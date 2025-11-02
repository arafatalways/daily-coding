import mongoose from "mongoose";
const BlogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Blog title is required"],
        trim: true,
        minlength: [3, "Title must be at least 3 characters long"],
        maxlength: [100, "Title cannot exceed 100 characters"],
    },
    subTitle: {
        type: String,
        required: [true, "Subtitle is required"],
        trim: true,
        minlength: [3, "Subtitle must be at least 3 characters long"],
        maxlength: [300, "Subtitle cannot exceed 150 characters"],
    },
    blogDetails: {
        type: String,
        required: [true, "Blog content is required"],
        trim: true,
        minlength: [3, "Blog content must be at least 10 characters long"],
    },
    imageURL: {
        type: String,
        required: [true, "Image URL is required"],
        trim: true,
    },
    category: {
        type: String,
        required: [true, "Category is required"],
        trim: true,
        minlength: [3, "Category must be at least 3 characters long"],
        maxlength: [50, "Category cannot exceed 50 characters"],
    },
}, {
    timestamps: true, // createdAt, updatedAt automatically add হবে
    versionKey: false, // "__v" field remove করবে
});
export const BlogModel = mongoose.model("Blog", BlogSchema);
//# sourceMappingURL=blog.model.js.map