import { BlogModel } from "./blog.model.js";
const create = async (req) => {
    const blog = await BlogModel.insertOne(req.body);
    return blog;
};
export const BlogServices = {
    create,
};
//# sourceMappingURL=blog.services.js.map