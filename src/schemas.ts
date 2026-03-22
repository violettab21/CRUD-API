const productSchema = {
  type: "object",
  required: ["name", "description", "price", "category", "inStock"],
  properties: {
    id: { type: "string", format: "uuid" },
    name: { type: "string" },
    description: { type: "string" },
    price: { type: "number" },
    category: { type: "string" },
    inStock: { type: "boolean" },
  },
} as const;

const messageSchema = {
  type: "object",
  properties: {
    message: { type: "string" },
  },
};
export const getProductsSchema = {
  response: {
    200: {
      type: "array",
      items: productSchema,
    },
    500: messageSchema,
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
    404: messageSchema,
    400: messageSchema,
    500: messageSchema,
  },
} as const;

export const deleteProductSchema = {
  params: {
    type: "object",
    required: ["productId"],
    properties: {
      productId: { type: "string", format: "uuid" },
    },
  },
  response: {
    204: messageSchema,
    404: messageSchema,
    400: messageSchema,
    500: messageSchema,
  },
} as const;

export const updateProductSchema = {
  params: {
    type: "object",
    required: ["productId"],
    properties: {
      productId: { type: "string", format: "uuid" },
    },
  },
  body: productSchema,
  response: {
    200: productSchema,
    404: messageSchema,
    400: messageSchema,
    500: messageSchema,
  },
} as const;

export const postProductSchema = {
  body: productSchema,
  response: {
    201: productSchema,
    404: messageSchema,
    400: messageSchema,
    500: messageSchema,
  },
} as const;

console.log("hello");
