import { Category, Product } from "../models/index.mjs";
import { Op } from "sequelize";
import { AppError } from "../utils/app-error.mjs";
import { pick } from "../utils/pick.mjs";

export const LOW_STOCK = 3;

const FIELDS = ["name", "description", "price", "stock", "categoryId"];

const SORT = Object.freeze({
  newest: [
    ["createdAt", "DESC"],
    ["id", "DESC"],
  ],
  price_asc: [["price", "ASC"]],
  price_desc: [["price", "DESC"]],
});

const withCategory = { model: Category, attributes: ["id", "name"] };

export async function list(query, { admin = false } = {}) {
  const {
    search,
    categoryId,
    minPrice,
    maxPrice,
    inStock,
    lowStock,
    ids,
    visibility,
    sort,
  } = query;

  const where = {};

  if (!admin || !visibility) where.isActive = true;
  else if (visibility === "hidden") where.isActive = false;

  if (search) {
    const like = { [Op.like]: [`${search}`] };
    where[Op.or] = [
      { name: like },
      { description: like },
      { "$Category.name$": like },
    ];
  }
  if (categoryId) where.categoryId = categoryId;
  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) where.price[Op.gte] = Number(minPrice);
    if (maxPrice) where.price[Op.lte] = Number(maxPrice);
  }
  if (inStock === "true") where.stock = { [Op.gt]: 0 };
  if (lowStock === "true") where.stock = { [Op.lte]: LOW_STOCK };
  if (ids)
    where.id = String(ids)
      .split(",")
      .map(Number)
      .filter(Number.isInteger)
      .slice(0, 50);

  const result = await Product.findAndCountAll({
    where,
    include: withCategory,
    order: SORT[sort] ?? SORT.newest,
  });

  return result;
}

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
