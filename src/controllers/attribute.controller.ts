import { Request, Response } from "express";
import { attributeService } from "../services/attribute.service";

export const attributeController = {
  getAll: async (req: Request, res: Response) => {
    try {
      const data = await attributeService.getAll();
      return res
        .status(200)
        .json({ message: "Lấy thuộc tính thành công", data });
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: "Đã có lỗi xảy ra", error: error.message });
    }
  },

  getById: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const data = await attributeService.getById(Number(id));
      if (!data)
        return res.status(404).json({ message: "Thuộc tính không tồn tại" });

      return res
        .status(200)
        .json({ message: "Lấy chi tiết thuộc tính thành công", data });
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: "Đã có lỗi xảy ra", error: error.message });
    }
  },

  create: async (req: Request, res: Response) => {
    try {
      const data = await attributeService.create(req.body);
      return res
        .status(201)
        .json({ message: "Tạo thuộc tính thành công", data });
    } catch (error: any) {
      return res.status(400).json({
        message: "Tạo thuộc tính không thành công",
        error: error.message,
      });
    }
  },

  update: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const data = await attributeService.update(req.body, Number(id));
      return res
        .status(200)
        .json({ message: "Cập nhật thuộc tính thành công", data });
    } catch (error: any) {
      return res.status(400).json({
        message: "Cập nhật thuộc tính không thành công",
        error: error.message,
      });
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      await attributeService.delete(Number(id));
      return res.status(200).json({ message: "Xóa thuộc tính thành công" });
    } catch (error: any) {
      return res.status(400).json({
        message: "Xóa thuộc tính không thành công",
        error: error.message,
      });
    }
  },
};
