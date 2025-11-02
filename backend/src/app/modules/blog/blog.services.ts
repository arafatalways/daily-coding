import { Request } from "express";
import { BlogModel } from "./blog.model.js";

const create = async (req: Request) => {
  const blog = await BlogModel.insertOne(req.body);
  return blog;
};

export const BlogServices = {
  create,
};
