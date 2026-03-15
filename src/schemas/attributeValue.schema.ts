import z from "zod";

export const createAttributeValueSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/, { message: "ID thuộc tính phải là số" }),
  }),
  body: z.object({
    value: z.string({ message: "Giá trị không được để trống" }),
  }),
});

export const deleteAttributeValueSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/, { message: "ID thuộc tính phải là số" }),
    valueId: z.string().regex(/^\d+$/, { message: "ID giá trị phải là số" }),
  }),
});
