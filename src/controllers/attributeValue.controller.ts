import { Request, Response } from "express";
import { attributeValueService } from "../services/attributeValue.service";

export const attributeValueController = {
  create: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { value } = req.body;

      const data = await attributeValueService.create(Number(id), value);

      return res.status(201).json({
        message: "Thêm giá trị thuộc tính thành công",
        data,
      });
    } catch (error: any) {
      return res.status(400).json({
        message: "Thêm giá trị thuộc tính thất bại",
        error: error.message,
      });
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      const { valueId } = req.params;
      await attributeValueService.delete(Number(valueId));

      return res
        .status(200)
        .json({ message: "Xóa giá trị thuộc tính thành công" });
    } catch (error: any) {
      return res.status(400).json({
        message: "Xóa giá trị thuộc tính thất bại",
        error: error.message,
      });
    }
  },
};
