import { CategoryModel } from "./category.model.js";
const create = async (req) => {
    const createCategory = CategoryModel.insertOne(req.body);
    return createCategory;
};
const update = async (req, id) => {
    const createCategory = CategoryModel.findByIdAndUpdate(id, req.body);
    return createCategory;
};
export const CategoryServices = {
    create,
    update,
};
//# sourceMappingURL=category.services.js.map