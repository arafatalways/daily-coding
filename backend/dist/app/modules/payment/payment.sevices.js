import { userModel } from "../user/user.model.js";
const success = async (email) => {
    const updateUser = await userModel.updateOne({
        email,
    }, {
        isPremium: true,
    });
    return {
        status: "Success",
        message: "Payment successfully added",
    };
};
export const paymentServices = {
    success,
};
//# sourceMappingURL=payment.sevices.js.map