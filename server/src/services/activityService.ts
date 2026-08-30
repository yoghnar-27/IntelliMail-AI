import { ActivityLog } from '../models/ActivityLog';
import { isMongoConnected } from '../config/db';

const inMemoryLogs: any[] = [];

export class ActivityService {
  static async logActivity(
    userId: string,
    action: string,
    resourceId: string = '',
    status: 'success' | 'failure' = 'success',
    metadata: any = {}
  ) {
    const entry = {
      userId,
      action,
      resourceId,
      status,
      metadata,
      timestamp: new Date(),
    };

    if (isMongoConnected) {
      try {
        await ActivityLog.create(entry);
      } catch (err) {
        console.warn('[Activity Log Warning] Failed to write log:', err);
      }
    } else {
      inMemoryLogs.unshift(entry);
    }
  }

  static async getUserActivity(userId: string, limit: number = 50) {
    if (!isMongoConnected) {
      return inMemoryLogs.slice(0, limit);
    }

    return await ActivityLog.find({ userId }).sort({ timestamp: -1 }).limit(limit);
  }
}
