/** Reglas de navegación del wizard de agendamiento (5 pasos) */

export type BookingStep = 1 | 2 | 3 | 4 | 5;

export type BookingFlowState = {
  clientName?: string;
  clientPhone?: string;
  clientEmail?: string;
  serviceId?: string;
  barberId?: string;
  scheduledAt?: string;
};

export function hasClientDetails(state: BookingFlowState): boolean {
  return !!(state.clientName?.trim() && state.clientPhone?.trim() && state.clientEmail?.trim());
}

export function isBookingStepComplete(step: BookingStep, state: BookingFlowState): boolean {
  switch (step) {
    case 1:
      return hasClientDetails(state);
    case 2:
      return !!state.serviceId;
    case 3:
      return !!state.barberId;
    case 4:
      return !!state.scheduledAt;
    case 5:
      return !!(hasClientDetails(state) && state.serviceId && state.barberId && state.scheduledAt);
    default:
      return false;
  }
}

export function canNavigateBookingStep(step: BookingStep, state: BookingFlowState): boolean {
  if (step === 1) return true;
  if (step === 2) return hasClientDetails(state);
  if (step === 3) return hasClientDetails(state) && !!state.serviceId;
  if (step === 4) return hasClientDetails(state) && !!state.serviceId && !!state.barberId;
  if (step === 5) return isBookingStepComplete(5, state);
  return false;
}

export function bookingStepHref(step: BookingStep): string {
  switch (step) {
    case 1:
      return '/agendar';
    case 2:
      return '/agendar/servicio';
    case 3:
      return '/agendar/barbero';
    case 4:
      return '/agendar/fecha';
    case 5:
      return '/agendar/confirmar';
    default:
      return '/agendar';
  }
}

export function missingBookingStepMessage(state: BookingFlowState): string | null {
  if (!hasClientDetails(state)) return 'Completa tus datos para continuar.';
  if (!state.serviceId) return 'Selecciona un servicio para continuar.';
  if (!state.barberId) return 'Selecciona un barbero para continuar.';
  if (!state.scheduledAt) return 'Elige fecha y horario para continuar.';
  return null;
}

/** Validación del botón Continuar en cada pantalla del wizard */
export function canContinueFromStep(step: BookingStep, state: BookingFlowState): boolean {
  if (step === 1) return hasClientDetails(state);
  if (step === 2) return hasClientDetails(state) && !!state.serviceId;
  if (step === 3) return hasClientDetails(state) && !!state.serviceId && !!state.barberId;
  if (step === 4) return isBookingStepComplete(5, state);
  return isBookingStepComplete(5, state);
}

export function continueBlockMessage(step: BookingStep, state: BookingFlowState): string | null {
  if (step === 1 && !hasClientDetails(state)) return 'Completa nombre, celular y correo para continuar.';
  if (step === 2) {
    if (!hasClientDetails(state)) return 'Completa tus datos para continuar.';
    if (!state.serviceId) return 'Selecciona un servicio para continuar.';
    return null;
  }
  if (step === 3) {
    if (!state.serviceId) return 'Selecciona un servicio para continuar.';
    if (!state.barberId) return 'Selecciona un barbero para continuar.';
    return null;
  }
  if (step === 4) return missingBookingStepMessage(state);
  return null;
}
