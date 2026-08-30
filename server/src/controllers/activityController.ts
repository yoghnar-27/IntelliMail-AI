import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { ActivityService } from '../services/activityService';
import { sendSuccess, sendError } from '../utils/response';

export class ActivityController {
  static async getActivity(req: AuthenticatedRequest, res: Response) {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const logs = await ActivityService.getUserActivity(req.user!.id, limit);
      return sendSuccess(res, logs);
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }
}
