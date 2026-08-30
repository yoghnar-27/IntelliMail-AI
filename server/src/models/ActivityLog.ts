import mongoose, { Schema, Document } from 'mongoose';

export interface IActivityLog extends Document {
  userId: string;
  action: string;
  resourceId?: string;
  status: 'success' | 'failure';
  metadata?: any;
  timestamp: Date;
}

const ActivityLogSchema: Schema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    action: { type: String, required: true },
    resourceId: { type: String, default: '' },
    status: { type: String, enum: ['success', 'failure'], default: 'success' },
    metadata: { type: Schema.Types.Mixed, default: {} },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const ActivityLog = mongoose.models.ActivityLog || mongoose.model<IActivityLog>('ActivityLog', ActivityLogSchema);
