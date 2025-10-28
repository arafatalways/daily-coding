import type { Request } from "express";
import { CategoryModel } from "./category.model.js";

const create = async (req: Request) => {
  const createCategory = CategoryModel.insertOne(req.body);
  return createCategory;
};

export const CategoryServices = {
  create,
};
