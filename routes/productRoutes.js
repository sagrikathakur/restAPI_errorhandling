import express from "express";

import {
  create,
  getAll,
  getById
} from '../controller/controller.js'
import { validate } from "../middleware/validate.js";
import { productSchema } from "../validation/productValidate.js";

const router = express.Router();


router.post("/", validate(productSchema), create);
router.get("/", getAll);
router.get("/:id", getById)


export default router;