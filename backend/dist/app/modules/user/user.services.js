import { userModel } from "./user.model.js";
import { encryptPassword } from "../../utils/password.js";
const createUser = async (req, res) => {
    const createdUser = await userModel.insertOne({
        ...req.body,
        password: await encryptPassword(req.body.password),
    });
    return createdUser;
};
export const userServices = {
    createUser,
};
//# sourceMappingURL=user.services.js.map