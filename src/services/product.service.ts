import { Prisma } from "../generated/prisma/client";
import { prisma } from "../utils/prisma";

export const productService = {
  getAll: async () => {
    return await prisma.product.findMany({});
  },
  create: async (data: any) => {
    const { attributeValueIds, ...productData } = data;

    return await prisma.product.create({
      data: {
        ...productData,
        productAttributeValues: {
          create: attributeValueIds?.map((id: number) => ({
            attributeValueId: id,
          })),
        },
      },
      include: { productAttributeValues: true },
    });
  },
  search: async (q: string) => {
    return await prisma.product.findMany({
      where: {
        OR: [
          {
            name: {
              contains: q,
            },
          },
          {
            description: {
              contains: q,
            },
          },
        ],
      },
    });
  },
  getById: async (id: number) => {
    return await prisma.product.findUnique({
      where: { id },
      include: {
        productAttributeValues: {
          include: {
            attributeValue: {
              include: { attribute: true },
            },
          },
        },
      },
    });
  },
  update: async (data: any, id: number) => {
    const { attributeValueIds, ...productData } = data;

    return await prisma.product.update({
      where: { id },
      data: {
        ...productData,
        productAttributeValues: {
          deleteMany: {},
          create: attributeValueIds?.map((id: number) => ({
            attributeValueId: id,
          })),
        },
      },
      include: { productAttributeValues: true },
    });
  },
  delete: async (id: number) => {
    return await prisma.product.delete({
      where: { id },
    });
  },
};
