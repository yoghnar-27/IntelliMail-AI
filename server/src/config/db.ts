import mongoose from 'mongoose';
import { env } from './env';

export let isMongoConnected = false;

export const connectDB = async (): Promise<void> => {
  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 3000,
    });
    isMongoConnected = true;
    console.log(`[Database] MongoDB Connected: ${mongoose.connection.host}`);
  } catch (error: any) {
    isMongoConnected = false;
    console.warn(`[Database Warning] MongoDB connection failed (${error.message}). Running in-memory database fallback mode for instant local preview.`);
  }
};
