import { Category } from "../models/index.mjs";

export const list = () => Category.findAll({ order: [["name", "ASC"]] });

export const create = ({ name }) => Category.create({ name });
