import { userModel } from "./user.model.js";
import { encryptPassword } from "../../utils/password.js";
import { sslCommerz } from "../../utils/sslcommerz/sslCommerz.js";
const createUser = async (req, res) => {
    const createdUser = await userModel.insertOne({
        ...req.body,
        password: await encryptPassword(req.body.password),
    });
    // console.log(createdUser);
    const payment = await sslCommerz({
        name: createdUser.name,
        email: createdUser.email,
    });
    return {
        user: createdUser,
        payment: {
            status: payment.status,
            GatewayPageURL: payment.GatewayPageURL,
        },
    };
};
export const userServices = {
    createUser,
};
//# sourceMappingURL=user.services.js.map