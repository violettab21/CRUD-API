export interface IProduct {
  id?: string;
  name: string;
  description: string;
  price: number;
  category: string;
  inStock: boolean;
}

export interface IParams {
  productId: string;
}

export interface IReply {
  200: IProduct;
}

export interface IBody {
  id?: string;
  name: string;
  description: string;
  price: number;
  category: string;
  inStock: boolean;
}
