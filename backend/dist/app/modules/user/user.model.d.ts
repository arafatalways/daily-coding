import mongoose from "mongoose";
import { string } from "zod";
export declare const User: mongoose.Model<{
    email: typeof string;
    password: typeof string;
    role: typeof string;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    email: typeof string;
    password: typeof string;
    role: typeof string;
}, {}, mongoose.DefaultSchemaOptions> & {
    email: typeof string;
    password: typeof string;
    role: typeof string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    email: typeof string;
    password: typeof string;
    role: typeof string;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    email: typeof string;
    password: typeof string;
    role: typeof string;
}>, {}, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & mongoose.FlatRecord<{
    email: typeof string;
    password: typeof string;
    role: typeof string;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
//# sourceMappingURL=user.model.d.ts.map