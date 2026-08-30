import mongoose, { Schema, Document } from 'mongoose';

export interface IAIInteraction extends Document {
  userId: string;
  emailId?: string;
  threadId?: string;
  action: 'summarize' | 'reply' | 'rewrite' | 'explain' | 'action-items';
  promptMetadata?: any;
  generatedResult: string;
  tone?: string;
  timestamp: Date;
}

const AIInteractionSchema: Schema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    emailId: { type: String, default: '' },
    threadId: { type: String, default: '' },
    action: { 
      type: String, 
      enum: ['summarize', 'reply', 'rewrite', 'explain', 'action-items'],
      required: true 
    },
    promptMetadata: { type: Schema.Types.Mixed, default: {} },
    generatedResult: { type: String, required: true },
    tone: { type: String, default: 'Professional' },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const AIInteraction = mongoose.models.AIInteraction || mongoose.model<IAIInteraction>('AIInteraction', AIInteractionSchema);
