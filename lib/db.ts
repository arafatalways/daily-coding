import mongoose from "mongoose";

export const connectToDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI as string);
    console.log(await "MongoDB Connected");
  } catch (error) {
    console.log(error);
  }
};
