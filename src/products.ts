import type { IProduct } from "./types.js";

export interface ProductsStorage {
  products: IProduct[];
  getProducts(): IProduct[];
  getProduct(id: string): IProduct | null;
  isProductExist(id: string): boolean;
  addProduct(product: IProduct): void;
  getProductIndex(id: string): number;
  updateProduct(id: string, updatedProduct: IProduct): void;
  deleteProduct(id: string): void;
  syncProducts(products: IProduct[]): void;
}

export const productsStorage: ProductsStorage = {
  products: [],
  syncProducts(products: IProduct[]) {
    this.products = products;
  },
  getProducts() {
    return this.products;
  },
  getProduct(id: string) {
    return this.products.find((product) => product.id === id) || null;
  },
  getProductIndex(id: string) {
    return this.products.findIndex((product) => product.id === id);
  },
  isProductExist(id: string) {
    return this.products.find((product) => product.id === id) ? true : false;
  },
  addProduct(product: IProduct) {
    this.products.push(product);
  },
  updateProduct(id: string, updatedProduct: IProduct) {
    const index = this.getProductIndex(id);
    const product: IProduct = {
      id: id,
      name: updatedProduct.name,
      description: updatedProduct.description,
      price: updatedProduct.price,
      category: updatedProduct.category,
      inStock: updatedProduct.inStock,
    };
    this.products[index] = product;
  },

  deleteProduct(id: string) {
    const index = this.getProductIndex(id);

    this.products.splice(index, 1);
  },
};
