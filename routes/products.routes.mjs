import { Router } from "express";
import { adminOnly, authGuard, optionalAuth } from "../middleware/auth.mjs";
import { requireFields } from "../middleware/require-fields.mjs";

import * as c from "../controllers/produscts.controller.mjs";

export const productsRouter = Router();
const admin = [authGuard, adminOnly];

productsRouter
  .route("/")
  .get(optionalAuth, c.list)
  .post(...admin, requireFields("name", "price", "categoryId"), c.create);

productsRouter
  .route("/:id")
  .get(optionalAuth, c.getOne)
  .put(...admin, c.update)
  .delete(...admin, c.remove);
