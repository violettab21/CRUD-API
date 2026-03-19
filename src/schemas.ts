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
};

export const getProductsSchema = {
  response: {
    200: {
      type: "array",
      items: productSchema,
    },
  },
};
console.log("hello");
