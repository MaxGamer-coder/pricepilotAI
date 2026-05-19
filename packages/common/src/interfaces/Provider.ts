export enum StoreEnum {
  TAKEALOT = 'takealot',
  CHECKERS = 'checkers_sixty60',
  AMAZON_ZA = 'amazon_za'
}

export enum StockStatusEnum {
  IN_STOCK = 'in_stock',
  OUT_OF_STOCK = 'out_of_stock'
}

export interface RawProductListing {
  storeProductId: string;
  title: string;
  description?: string;
  brand?: string;
  price: number;
  listPrice?: number;
  url: string;
  imageUrl: string;
  gtin?: string;
  stockStatus: StockStatusEnum;
  deliveryEta: string;
}

export interface IStoreProvider {
  storeSlug: StoreEnum;
  fetchUpdates(categoryContext: string): Promise<RawProductListing[]>;
}
