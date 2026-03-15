import { Prisma } from "../generated/prisma/client";
import { prisma } from "../utils/prisma";

export const attributeService = {
  getAll: async () => {
    return await prisma.attribute.findMany({
      include: { _count: { select: { attributeValues: true } } },
    });
  },

  getById: async (id: number) => {
    return await prisma.attribute.findUnique({
      where: { id },
      include: { attributeValues: true },
    });
  },

  create: async (data: Prisma.AttributeCreateInput) => {
    return await prisma.attribute.create({ data });
  },

  update: async (data: Prisma.AttributeUpdateInput, id: number) => {
    return await prisma.attribute.update({
      where: { id },
      data,
    });
  },

  delete: async (id: number) => {
    return await prisma.attribute.delete({
      where: { id },
    });
  },
};
