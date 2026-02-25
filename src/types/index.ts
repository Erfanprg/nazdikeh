// Common types used across the application

export interface CrawlerProduct {
  site_product_id: string;
  site_url: string;
  part_number?: string;
  brand: string;
  model: string;
  price: number;
  in_stock: boolean;
  color: string;
  warranty: string;
  attributes: Record<string, string | number | boolean>;
}

export interface CrawlerIngestRequest {
  site_id: number;
  products: CrawlerProduct[];
}

export interface NormalizedColor {
  id: number;
  name: string;
}

export interface NormalizedWarranty {
  id: number;
  name: string;
  durationMonths?: number;
  type?: string;
}

export interface ProductMatchCriteria {
  brandId: number;
  model: string;
  partNumber?: string;
  identityAttributes?: Record<string, any>;
}

export interface PriceAnalysisFilter {
  category?: string;
  brand?: string;
  model?: string;
  viewMode?: 'all' | 'cheaper_sites' | 'expensive_sites' | 'not_available' | 'exclusive';
  sortBy?: 'biggest_loss' | 'biggest_win' | 'price_high' | 'price_low';
  page?: number;
  limit?: number;
}

export interface ProductMatrixFilter {
  brand: string;
  model: string;
  storage?: string;
  color?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
