import express from "express";
import { validate } from "../middlewares/validate.middleware";
import { attributeController } from "../controllers/attribute.controller";
import {
  createAttributeSchema,
  updateAttributeSchema,
  getAttributeByIdSchema,
} from "../schemas/attribute.schema";
import {
  createAttributeValueSchema,
  deleteAttributeValueSchema,
} from "../schemas/attributeValue.schema";
import { attributeValueController } from "../controllers/attributeValue.controller";

const router = express.Router();

router.get("/", attributeController.getAll);
router.get(
  "/:id",
  validate(getAttributeByIdSchema),
  attributeController.getById,
);
router.post("/", validate(createAttributeSchema), attributeController.create);
router.put("/:id", validate(updateAttributeSchema), attributeController.update);
router.delete(
  "/:id",
  validate(getAttributeByIdSchema),
  attributeController.delete,
);

router.post(
  "/:id/values",
  validate(createAttributeValueSchema),
  attributeValueController.create,
);

router.delete(
  "/:id/values/:valueId",
  validate(deleteAttributeValueSchema),
  attributeValueController.delete,
);

export const attributeRouter = router;
