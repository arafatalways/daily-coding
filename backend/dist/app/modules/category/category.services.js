import { CategoryModel } from "./category.model.js";
const create = async (req) => {
    const createCategory = CategoryModel.insertOne(req.body);
    return createCategory;
};
export const CategoryServices = {
    create,
};
//# sourceMappingURL=category.services.js.map