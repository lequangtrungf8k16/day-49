import { Request, Response } from "express";
import { productService } from "../services/product.service";

export const productController = {
  getAll: async (req: Request, res: Response) => {
    try {
      const { q } = req.query;
      let products;

      if (q) {
        products = await productService.search(q as string);
      } else {
        products = await productService.getAll();
      }

      return res.status(200).json({
        message: !q ? "Lấy dữ liệu thành công" : "Tìm kiếm thành công",
        data: products,
      });
    } catch (error: any) {
      return res.status(500).json({
        message: "Đã có lỗi xảy ra",
        error: error.message,
      });
    }
  },
  create: async (req: Request, res: Response) => {
    try {
      const product = await productService.create(req.body);
      return res.status(201).json({
        message: "Tạo sản phẩm thành công",
        data: product,
      });
    } catch (error: any) {
      return res.status(400).json({
        message: "Tạo sản phẩm không thành công",
        error: error.message,
      });
    }
  },
  getById: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      const product = await productService.getById(Number(id));

      if (!product) {
        return res.status(404).json({
          message: "Sản phẩm không tồn tại",
        });
      }

      return res.status(200).json({
        message: "Lấy chi tiết sản phẩm thành công",
        data: product,
      });
    } catch (error: any) {
      return res.status(500).json({
        message: "Đã có lỗi xảy ra",
        error: error.message,
      });
    }
  },
  update: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const productData = req.body;
      const product = await productService.update(productData, Number(id));

      return res.status(200).json({
        message: "Cập nhật sản phẩm thành công",
        data: product,
      });
    } catch (error: any) {
      return res.status(400).json({
        message: "Cập nhật sản phẩm không thành công",
        error: error.message,
      });
    }
  },
  delete: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const product = await productService.delete(Number(id));

      return res.status(200).json({
        message: "Xóa sản phẩm thành công",
        data: product,
      });
    } catch (error: any) {
      return res.status(400).json({
        message: "Xóa sản phẩm không thành công",
        error: error.message,
      });
    }
  },
};
