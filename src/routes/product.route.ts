import express from "express";
import { validate } from "../middlewares/validate.middleware";
import { productController } from "../controllers/product.controller";
import {
  createProductSchema,
  updateProductSchema,
} from "../schemas/product.schema";

const router = express.Router();

router.get("/", productController.getAll);
router.get("/:id", productController.getById);

router.post("/", validate(createProductSchema), productController.create);

router.put("/:id", validate(updateProductSchema), productController.update);
router.patch("/:id", validate(updateProductSchema), productController.update);

router.delete("/:id", productController.delete);

export const productRouter = router;
