const API_VERSION = process.env.WHATSAPP_API_VERSION ?? 'v21.0';

export type MetaWhatsAppDiscovery = {
  userId?: string;
  userName?: string;
  wabaId?: string;
  wabaName?: string;
  phoneNumberId?: string;
  displayPhoneNumber?: string;
  verifiedName?: string;
  errors: string[];
};

type GraphList<T> = { data?: T[]; error?: { message: string; code: number } };

async function graphGet<T>(path: string, accessToken: string): Promise<T> {
  const url = `https://graph.facebook.com/${API_VERSION}${path}`;
  const sep = path.includes('?') ? '&' : '?';
  const res = await fetch(`${url}${sep}access_token=${accessToken}`);
  const data = (await res.json()) as T & { error?: { message: string } };
  if (!res.ok || data.error) {
    throw new Error(data.error?.message ?? `Graph API ${res.status}`);
  }
  return data;
}

/** Valida token y obtiene Phone Number ID automáticamente si es posible */
export async function discoverMetaWhatsAppConfig(
  accessToken: string,
): Promise<MetaWhatsAppDiscovery> {
  const result: MetaWhatsAppDiscovery = { errors: [] };

  try {
    const me = await graphGet<{ id: string; name: string }>('/me?fields=id,name', accessToken);
    result.userId = me.id;
    result.userName = me.name;
  } catch (e) {
    result.errors.push(`Token inválido o expirado: ${(e as Error).message}`);
    return result;
  }

  // Descubrir WABA IDs desde permisos granulares del token
  try {
    const debug = await graphGet<{
      data?: {
        granular_scopes?: Array<{ scope: string; target_ids?: string[] }>;
      };
    }>(`/debug_token?input_token=${accessToken}`, accessToken);

    const wabaIds = new Set<string>();
    for (const scope of debug.data?.granular_scopes ?? []) {
      if (scope.scope.startsWith('whatsapp_business')) {
        scope.target_ids?.forEach((id) => wabaIds.add(id));
      }
    }

    for (const wabaId of wabaIds) {
      try {
        const waba = await graphGet<{
          id: string;
          name?: string;
          phone_numbers?: GraphList<{
            id: string;
            display_phone_number?: string;
            verified_name?: string;
          }>;
        }>(
          `/${wabaId}?fields=id,name,phone_numbers{id,display_phone_number,verified_name}`,
          accessToken,
        );

        const phone = waba.phone_numbers?.data?.[0];
        if (phone?.id) {
          result.wabaId = waba.id;
          result.wabaName = waba.name;
          result.phoneNumberId = phone.id;
          result.displayPhoneNumber = phone.display_phone_number;
          result.verifiedName = phone.verified_name;
          return result;
        }
      } catch {
        // probar siguiente WABA
      }
    }
  } catch (e) {
    result.errors.push(`debug_token: ${(e as Error).message}`);
  }

  const wabaPaths = [
    '/me/whatsapp_business_accounts?fields=id,name,phone_numbers{id,display_phone_number,verified_name}',
    '/me/businesses?fields=id,name,owned_whatsapp_business_accounts{id,name,phone_numbers{id,display_phone_number,verified_name}}',
  ];

  for (const path of wabaPaths) {
    try {
      const data = await graphGet<GraphList<{
        id: string;
        name?: string;
        phone_numbers?: GraphList<{
          id: string;
          display_phone_number?: string;
          verified_name?: string;
        }>;
        owned_whatsapp_business_accounts?: GraphList<{
          id: string;
          name?: string;
          phone_numbers?: GraphList<{
            id: string;
            display_phone_number?: string;
            verified_name?: string;
          }>;
        }>;
      }>>(path, accessToken);

      const wabas =
        data.data?.flatMap((b) =>
          b.owned_whatsapp_business_accounts?.data?.length
            ? b.owned_whatsapp_business_accounts.data
            : [b],
        ) ?? [];

      for (const waba of wabas) {
        const phone = waba.phone_numbers?.data?.[0];
        if (phone?.id) {
          result.wabaId = waba.id;
          result.wabaName = waba.name;
          result.phoneNumberId = phone.id;
          result.displayPhoneNumber = phone.display_phone_number;
          result.verifiedName = phone.verified_name;
          return result;
        }
      }

      if (wabas.length > 0 && !result.wabaId) {
        result.wabaId = wabas[0].id;
        result.wabaName = wabas[0].name;
      }
    } catch (e) {
      result.errors.push(`Ruta ${path}: ${(e as Error).message}`);
    }
  }

  if (result.wabaId && !result.phoneNumberId) {
    try {
      const phones = await graphGet<
        GraphList<{
          id: string;
          display_phone_number?: string;
          verified_name?: string;
        }>
      >(`/${result.wabaId}/phone_numbers?fields=id,display_phone_number,verified_name`, accessToken);

      const phone = phones.data?.[0];
      if (phone) {
        result.phoneNumberId = phone.id;
        result.displayPhoneNumber = phone.display_phone_number;
        result.verifiedName = phone.verified_name;
      }
    } catch (e) {
      result.errors.push(`Phone numbers: ${(e as Error).message}`);
    }
  }

  if (!result.phoneNumberId) {
    result.errors.push(
      'No se encontró Phone Number ID. Cópialo manualmente desde Meta → WhatsApp → API Setup.',
    );
  }

  return result;
}

export async function validatePhoneNumberId(
  accessToken: string,
  phoneNumberId: string,
): Promise<{ ok: boolean; displayPhoneNumber?: string; verifiedName?: string; error?: string }> {
  try {
    const data = await graphGet<{
      display_phone_number?: string;
      verified_name?: string;
    }>(`/${phoneNumberId}?fields=display_phone_number,verified_name`, accessToken);

    return {
      ok: true,
      displayPhoneNumber: data.display_phone_number,
      verifiedName: data.verified_name,
    };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

export async function listMessageTemplates(accessToken: string, wabaId: string) {
  try {
    const data = await graphGet<
      GraphList<{ name: string; status: string; language: string }>
    >(`/${wabaId}/message_templates?fields=name,status,language`, accessToken);
    return data.data ?? [];
  } catch {
    return [];
  }
}
