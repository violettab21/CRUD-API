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
  201: IProduct;
  400: IReplyError;
  404: IReplyError;
  500: IReplyError;
}

export interface IReplyError {
  message: string;
}

export interface IReplyProducts {
  200: IProduct[];
  500: IReplyError;
}

export interface IBody {
  id?: string;
  name: string;
  description: string;
  price: number;
  category: string;
  inStock: boolean;
}
