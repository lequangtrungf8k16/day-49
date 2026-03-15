import { prisma } from "../utils/prisma";

export const attributeValueService = {
  create: async (attributeId: number, value: string) => {
    return await prisma.attribute_value.create({
      data: {
        value,
        attributeId,
      },
    });
  },

  delete: async (id: number) => {
    return await prisma.attribute_value.delete({
      where: { id },
    });
  },
};
