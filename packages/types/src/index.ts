/** Roles compartidos entre ambas aplicaciones */
export type UserRole = 'client' | 'staff' | 'admin' | 'super-admin';

export type Address = {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

/** Brissel — joyas */
export type Gemstone = {
  type: string;
  quantity: number;
  carats?: number;
  certified?: boolean;
};

export type ProductImage = {
  url: string;
  alt?: string;
  order: number;
};

export type Dimensions = {
  length?: number;
  width?: number;
  height?: number;
  unit: 'mm' | 'cm';
};

export type OrderItem = {
  productId: string;
  name: string;
  slug: string;
  price: number;
  quantity: number;
  imageUrl?: string;
};

export type AIAnalysisResult = {
  jewelryType?: string;
  estimatedMetal?: string;
  hasGemstones?: boolean;
  condition?: 'excellent' | 'good' | 'fair' | 'poor';
  hallmarks?: string[];
  confidence?: number;
  rawNotes?: string;
};
