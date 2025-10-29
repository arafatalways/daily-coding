import type { Request } from "express";
import { CategoryModel } from "./category.model.js";

const create = async (req: Request) => {
  const createCategory = CategoryModel.insertOne(req.body);
  return createCategory;
};

const update = async (req: Request, id: string) => {
  const createCategory = CategoryModel.findByIdAndUpdate(id, req.body);
  return createCategory;
};

export const CategoryServices = {
  create,
  update,
};
