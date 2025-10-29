import type { Request } from "express";
export declare const CategoryServices: {
    create: (req: Request) => Promise<import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        title: string;
    }, {}, {
        timestamps: true;
        versionKey: false;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        title: string;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }>;
    update: (req: Request, id: string) => Promise<(import("mongoose").Document<unknown, {}, {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        title: string;
    }, {}, {
        timestamps: true;
        versionKey: false;
    }> & {
        createdAt: NativeDate;
        updatedAt: NativeDate;
    } & {
        title: string;
    } & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
};
//# sourceMappingURL=category.services.d.ts.map