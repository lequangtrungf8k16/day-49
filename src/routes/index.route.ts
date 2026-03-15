import express from "express";
import { userRouter } from "./user.route";
import { productRouter } from "./product.route";
import { attributeRouter } from "./attribute.route";

const router = express.Router();

router.use("/users", userRouter);
router.use("/products", productRouter);
router.use("/attributes", attributeRouter);

export const rootRouter = router;
