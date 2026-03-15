import z from "zod";

const productBodySchema = z.object({
  name: z.string().min(1, { message: "Tên không được để trống" }),
  description: z.string().optional(),
  price: z.number().min(0, { message: "Giá không được âm" }),
  stock: z.number().int().min(0, { message: "Kho không được âm" }),

  attributeValueIds: z
    .array(z.number(), { message: "Danh sách ID thuộc tính phải là mảng số" })
    .optional(),
});

export const createProductSchema = z.object({
  body: productBodySchema,
});

export const updateProductSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/, { message: "ID sản phẩm phải là số" }),
  }),
  body: productBodySchema.partial(),
});
