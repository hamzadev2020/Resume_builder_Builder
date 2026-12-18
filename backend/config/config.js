
import mongoose from "mongoose";

export const DbConfig = async () => {
    try {
        const mongoUri = process.env.Mongo_Uri;

        if (!mongoUri) {
            throw new Error("Mongo_Uri is missing from .env file");
        }

        await mongoose.connect(mongoUri);

        console.log("MongoDB connected successfully!");
    } catch (error) {
        console.log("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};
