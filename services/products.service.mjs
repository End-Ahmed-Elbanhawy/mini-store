import { Category, Product } from "../models/index.mjs";
import { Op } from "sequelize";
import { AppError } from "../utils/app-error.mjs";
import { pick } from "../utils/pick.mjs";

export const LOW_STOCK = 3;

const FIELDS = ["name", "description", "price", "stock", "categoryId"];

const withCategory = { model: Category, attributes: ["id", "name"] };

export const list = async () =>
  await Product.findAndCountAll({
    include: withCategory,
    order: [
      ["createdAt", "DESC"],
      ["id", "DESC"],
    ],
  });

export async function getById(id, { includeHidden = false } = {}) {
  const product = await Product.findByPk(id, { include: withCategory });
  if (!product || (!product.isActive && !includeHidden))
    throw new AppError("Product not found", 404);
  return product;
}

export const create = (data) => Product.create(pick(data, FIELDS));

export const update = async (id, data) =>
  (await getById(id, { includeHidden: true })).update(pick(data, FIELDS));

export async function remove(id) {
  const product = await getById(id, { includeHidden: true });
  await product.destroy();
}
