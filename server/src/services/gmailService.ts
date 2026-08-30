import { GmailConnection } from '../models/GmailConnection';
import { decryptToken } from '../utils/encryption';
import { isMongoConnected } from '../config/db';

export class GmailService {
  static async getGmailTokens(userId: string): Promise<{ accessToken: string; refreshToken: string } | null> {
    if (!isMongoConnected) {
      return {
        accessToken: 'demo-access-token',
        refreshToken: 'demo-refresh-token',
      };
    }

    const conn = await GmailConnection.findOne({ userId, isConnected: true });
    if (!conn) {
      return {
        accessToken: 'demo-access-token',
        refreshToken: 'demo-refresh-token',
      };
    }

    return {
      accessToken: decryptToken(conn.encryptedAccessToken),
      refreshToken: decryptToken(conn.encryptedRefreshToken),
    };
  }

  static async getStatus(userId: string) {
    if (!isMongoConnected) {
      return {
        isConnected: true,
        email: 'demo@intellimail.io',
        provider: 'Gmail API (Demo Mode)',
      };
    }

    const conn = await GmailConnection.findOne({ userId });
    if (!conn || !conn.isConnected) {
      return { isConnected: false };
    }

    return {
      isConnected: true,
      email: conn.email,
      expiresAt: conn.expiresAt,
    };
  }

  static async disconnect(userId: string) {
    if (isMongoConnected) {
      await GmailConnection.findOneAndUpdate(
        { userId },
        { isConnected: false, encryptedAccessToken: '', encryptedRefreshToken: '' }
      );
    }
    return { success: true, message: 'Gmail account disconnected successfully.' };
  }
}
