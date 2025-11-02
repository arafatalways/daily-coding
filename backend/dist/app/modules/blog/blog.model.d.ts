import mongoose from "mongoose";
export declare const BlogModel: mongoose.Model<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    subTitle: string;
    blogDetails: string;
    imageURL: string;
    category: string;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    subTitle: string;
    blogDetails: string;
    imageURL: string;
    category: string;
}, {}, {
    timestamps: true;
    versionKey: false;
}> & {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    subTitle: string;
    blogDetails: string;
    imageURL: string;
    category: string;
} & {
    _id: mongoose.Types.ObjectId;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
    versionKey: false;
}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    subTitle: string;
    blogDetails: string;
    imageURL: string;
    category: string;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    subTitle: string;
    blogDetails: string;
    imageURL: string;
    category: string;
}>, {}, mongoose.ResolveSchemaOptions<{
    timestamps: true;
    versionKey: false;
}>> & mongoose.FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    title: string;
    subTitle: string;
    blogDetails: string;
    imageURL: string;
    category: string;
}> & {
    _id: mongoose.Types.ObjectId;
}>>;
//# sourceMappingURL=blog.model.d.ts.map