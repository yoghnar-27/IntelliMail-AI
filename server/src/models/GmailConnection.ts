import mongoose, { Schema, Document } from 'mongoose';

export interface IGmailConnection extends Document {
  userId: mongoose.Types.ObjectId | string;
  googleAccountId: string;
  email: string;
  encryptedAccessToken: string;
  encryptedRefreshToken: string;
  scopes: string[];
  expiresAt: Date;
  isConnected: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GmailConnectionSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.Mixed, required: true, index: true },
    googleAccountId: { type: String, required: true },
    email: { type: String, required: true },
    encryptedAccessToken: { type: String, required: true },
    encryptedRefreshToken: { type: String, required: true },
    scopes: { type: [String], default: [] },
    expiresAt: { type: Date, required: true },
    isConnected: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const GmailConnection = mongoose.models.GmailConnection || mongoose.model<IGmailConnection>('GmailConnection', GmailConnectionSchema);
