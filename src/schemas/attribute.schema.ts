import z from "zod";

export const attributeSchema = {
  params: z.object({
    id: z.string().regex(/^\d+$/, { message: "ID phải là số" }),
  }),

  body: z.object({
    name: z.string({ message: "Tên thuộc tính không được để trống" }),
  }),
};

export const createAttributeSchema = z.object({ body: attributeSchema.body });
export const updateAttributeSchema = z.object({
  params: attributeSchema.params,
  body: attributeSchema.body.partial(),
});
export const getAttributeByIdSchema = z.object({
  params: attributeSchema.params,
});
