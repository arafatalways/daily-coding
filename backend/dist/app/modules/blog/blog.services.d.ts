import { Request } from "express";
export declare const BlogServices: {
    create: (req: Request) => Promise<import("mongoose").Document<unknown, {}, {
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
        _id: import("mongoose").Types.ObjectId;
    }>;
};
//# sourceMappingURL=blog.services.d.ts.map