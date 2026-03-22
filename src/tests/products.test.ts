import { describe, it } from "node:test";
import assert from "node:assert";
import { setUpServer } from "../routes.js";
import { randomUUID } from "node:crypto";
import type { IProduct } from "../types.js";

const testProduct = {
  name: "test product new",
  description: "test description new",
  price: 1,
  category: "category",
  inStock: true,
};

const server = setUpServer(false);

describe("scenario 1: CRUD product", () => {
  let productId = "";
  it('requests the "/api/products" route with get method when no products', async () => {
    const response = await server.inject({
      method: "GET",
      url: "/api/products",
    });
    assert.strictEqual(response.statusCode, 200);
    assert.strictEqual(response.json().length, 0);
  });

  it('requests the "/api/products" route with post method', async () => {
    const response = await server.inject({
      method: "post",
      url: `/api/products`,
      payload: testProduct,
    });
    const { id, ...productData } = response.json();
    productId = id;

    assert.deepStrictEqual(productData, testProduct);
    assert.strictEqual(response.statusCode, 201);
    const productResponse = await server.inject({
      method: "get",
      url: `/api/products/${productId}`,
    });
    assert.deepStrictEqual(productResponse.json(), response.json());
    assert.strictEqual(productResponse.statusCode, 200);
  });

  it('requests the "/api/products/:productId" route with delete method', async () => {
    const response = await server.inject({
      method: "delete",
      url: `/api/products/${productId}`,
    });

    assert.strictEqual(response.statusCode, 204);
  });

  it('requests the "/api/products/:productId" route with get method when provided product id was deleted', async () => {
    const response = await server.inject({
      method: "get",
      url: `/api/products/${productId}`,
    });

    assert.strictEqual(response.statusCode, 404);
  });
});

describe("scenario2 - negative get/post/put", () => {
  let productId = "";
  it('requests the "/api/products/:productId" route with get method when invalid productId provided', async () => {
    const response = await server.inject({
      method: "GET",
      url: "/api/products/123",
    });
    assert.strictEqual(response.statusCode, 400);
  });

  it('requests the "/api/products/:productId" route with get method when non-existing id provided', async () => {
    const randomId = randomUUID();
    const response = await server.inject({
      method: "GET",
      url: `/api/products/${randomId}`,
    });
    assert.strictEqual(response.statusCode, 404);
  });

  it('requests the "/api/products" route with post method when invalid price provided', async () => {
    const testProduct = {
      name: "test product invalid",
      description: "test description",
      price: -1,
      category: "category",
      inStock: true,
    };
    const response = await server.inject({
      method: "POST",
      url: `/api/products`,
      payload: testProduct,
    });
    assert.strictEqual(response.statusCode, 400);
    const responseProducts = await server.inject({
      method: "get",
      url: `/api/products`,
    });
    const data = responseProducts.json();
    const index = data.findIndex(
      (product: IProduct) => product.name === testProduct.name,
    );
    assert.strictEqual(index, -1);
  });

  it('requests the "/api/products" route with put method, when invalid body provided', async () => {
    const testProduct = {
      name: "test product new",
      description: "test description",
      price: 1,
      category: "category",
      inStock: true,
    };
    const response = await server.inject({
      method: "POST",
      url: `/api/products`,
      payload: testProduct,
    });
    productId = response.json().id;
    const testProductUpdated = {
      name: "test product new upd",
      price: 1,
      category: "category",
      inStock: true,
    };
    const responseUpd = await server.inject({
      method: "put",
      url: `/api/products/${productId}`,
      payload: testProductUpdated,
    });
    assert.strictEqual(responseUpd.statusCode, 400);
    const responseProduct = await server.inject({
      method: "get",
      url: `/api/products/${productId}`,
    });
    const data = responseProduct.json();
    assert.strictEqual(data.name, testProduct.name);
  });
});

describe("scenario3 - negative delete/put", () => {
  it('request the "/api/products" route with delete method, when non-existing id passed', async () => {
    const randomId = randomUUID();
    const responseDelete = await server.inject({
      method: "DELETE",
      url: `/api/products/${randomId}`,
    });
    assert.strictEqual(responseDelete.statusCode, 404);
  });
  it('request the "/api/products" route with delete method, when invalid id passed', async () => {
    const responseDelete = await server.inject({
      method: "DELETE",
      url: `/api/products/123`,
    });
    assert.strictEqual(responseDelete.statusCode, 400);
  });
  it('request the "/api/products" route with put method, when non-existing id passed', async () => {
    const randomId = randomUUID();
    const responsePut = await server.inject({
      method: "PUT",
      url: `/api/products/${randomId}`,
      payload: testProduct,
    });
    assert.strictEqual(responsePut.statusCode, 404);
  });
  it('request the "/api/products" route with put method, when invalid id passed', async () => {
    const responsePut = await server.inject({
      method: "PUT",
      url: `/api/products/123`,
      payload: testProduct,
    });
    assert.strictEqual(responsePut.statusCode, 400);
  });
  it('request the "/api/products" route with put method, when id in body updated', async () => {
    const response = await server.inject({
      method: "POST",
      url: `/api/products`,
      payload: testProduct,
    });
    const productId = response.json().id;
    const testUpdatedProduct = {
      id: randomUUID(),
      name: "test product new updated",
      description: "test description",
      price: 1,
      category: "category",
      inStock: true,
    };
    const responsePut = await server.inject({
      method: "PUT",
      url: `/api/products/${productId}`,
      payload: testUpdatedProduct,
    });
    assert.strictEqual(responsePut.statusCode, 200);
    assert.strictEqual(responsePut.json().id, productId);
  });
});
