import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { AuthService } from '../services/authService';
import { sendSuccess, sendError } from '../utils/response';
import { createOAuth2Client, GMAIL_SCOPES } from '../config/oauth';
import { env } from '../config/env';

export class AuthController {
  static async startGoogleAuth(req: AuthenticatedRequest, res: Response) {
    if (!env.GOOGLE_CLIENT_ID) {
      // Direct user to demo login if Google credentials aren't set
      return res.redirect(`${env.CLIENT_URL}/login?demo=true`);
    }

    const oauth2Client = createOAuth2Client();
    const url = oauth2Client.generateAuthUrl({
      access_type: 'offline',
      scope: GMAIL_SCOPES,
      prompt: 'consent',
    });

    return res.redirect(url);
  }

  static async handleGoogleCallback(req: AuthenticatedRequest, res: Response) {
    const { code } = req.query;
    if (!code || typeof code !== 'string') {
      return res.redirect(`${env.CLIENT_URL}/login?error=missing_code`);
    }

    try {
      const oauth2Client = createOAuth2Client();
      const { tokens } = await oauth2Client.getToken(code);
      oauth2Client.setCredentials(tokens);

      const google = require('googleapis').google;
      const oauth2 = google.oauth2({ version: 'v2', auth: oauth2Client });
      const userInfo = await oauth2.userinfo.get();

      const { user, token } = await AuthService.handleGoogleOAuthCallback(userInfo.data, tokens);

      res.cookie('token', token, {
        httpOnly: true,
        secure: env.NODE_ENV === 'production',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      return res.redirect(`${env.CLIENT_URL}/dashboard?token=${token}`);
    } catch (error: any) {
      console.error('[Google OAuth Callback Error]', error);
      return res.redirect(`${env.CLIENT_URL}/login?error=auth_failed`);
    }
  }

  static async demoLogin(req: AuthenticatedRequest, res: Response) {
    try {
      const { user, token } = await AuthService.handleDemoLogin();
      res.cookie('token', token, {
        httpOnly: true,
        secure: env.NODE_ENV === 'production',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      return sendSuccess(res, { user, token }, 'Logged in to Demo account');
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async getMe(req: AuthenticatedRequest, res: Response) {
    try {
      if (!req.user) {
        return sendError(res, 'Not authenticated', 401);
      }
      const user = await AuthService.getCurrentUser(req.user.id);
      return sendSuccess(res, { user: user || req.user });
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async logout(req: AuthenticatedRequest, res: Response) {
    res.clearCookie('token');
    return sendSuccess(res, null, 'Logged out successfully');
  }
}
