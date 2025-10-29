import mongoose from "mongoose";
const CategortySchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minlength: [3, "Name must be at least 3 characters long"],
        maxlength: [50, "Name cannot exceed 50 characters"],
    },
}, {
    timestamps: true,
    versionKey: false, // "__v" field remove করে দেবে
});
export const CategoryModel = mongoose.model("Category", CategortySchema);
//# sourceMappingURL=category.model.js.map