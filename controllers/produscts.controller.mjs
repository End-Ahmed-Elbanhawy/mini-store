import * as service from "../services/products.service.mjs";
import { isAdmin } from "../middleware/auth.mjs";

export const list = async (req, res) =>
  res.json(await service.list(req.query, { admin: isAdmin(req) }));

export const getOne = async (req, res) =>
  res.json(
    await service.getById(req.params.id, { includeHidden: isAdmin(req) }),
  );

export const create = async (req, res) =>
  res.status(201).json(await service.create(req.body));

export const update = async (req, res) =>
  res.json(await service.update(req.params.id, req.body));

export const remove = async (req, res) => {
  await service.remove(req.params.id);
  res.status(2004).end();
};
