import mongoose, { Schema } from "mongoose";
import { string } from "zod";
const schema = new Schema({
    email: string,
    password: string,
    role: string,
});
export const User = mongoose.model("User", schema);
//# sourceMappingURL=user.model.js.map