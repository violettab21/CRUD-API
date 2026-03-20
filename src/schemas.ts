const productSchema = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    name: { type: "string" },
    description: { type: "string" },
    price: { type: "number" },
    category: { type: "string" },
    inStock: { type: "boolean" },
  },
} as const;

export const getProductsSchema = {
  response: {
    200: {
      type: "array",
      items: productSchema,
    },
  },
} as const;

export const getProductSchema = {
  params: {
    type: "object",
    required: ["productId"],
    properties: {
      productId: { type: "string", format: "uuid" },
    },
  },
  response: {
    200: productSchema,
  },
} as const;

export const postProductSchema = {
  body: productSchema,
  response: {
    201: productSchema,
  },
} as const;

console.log("hello");
