import mongoose, { Schema, Document } from 'mongoose';

export interface IEmailCache extends Document {
  userId: string;
  messageId: string;
  threadId: string;
  subject: string;
  sender: string;
  preview: string;
  timestamp: Date;
  labels: string[];
  cachedAt: Date;
}

const EmailCacheSchema: Schema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    messageId: { type: String, required: true, index: true },
    threadId: { type: String, required: true, index: true },
    subject: { type: String, default: '' },
    sender: { type: String, default: '' },
    preview: { type: String, default: '' },
    timestamp: { type: Date, default: Date.now },
    labels: { type: [String], default: [] },
    cachedAt: { type: Date, default: Date.now, expires: 86400 }, // 24h TTL cache
  },
  { timestamps: true }
);

export const EmailCache = mongoose.models.EmailCache || mongoose.model<IEmailCache>('EmailCache', EmailCacheSchema);
