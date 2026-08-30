import jwt from 'jsonwebtoken';
import { User, IUser } from '../models/User';
import { GmailConnection } from '../models/GmailConnection';
import { env } from '../config/env';
import { encryptToken } from '../utils/encryption';
import { isMongoConnected } from '../config/db';

// In-memory user session fallback for when MongoDB is disconnected during quick local run
let inMemoryUser: any = {
  _id: 'demo-user-123',
  googleId: 'google-100200300',
  name: 'Demo IntelliMail User',
  email: 'demo@intellimail.io',
  profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  createdAt: new Date(),
  lastLogin: new Date(),
};

export class AuthService {
  static generateToken(user: { id: string; email: string; name: string; isDemo?: boolean }): string {
    return jwt.sign(user, env.JWT_SECRET, { expiresIn: '7d' });
  }

  static async handleDemoLogin() {
    const token = this.generateToken({
      id: inMemoryUser._id,
      email: inMemoryUser.email,
      name: inMemoryUser.name,
      isDemo: true,
    });

    return {
      user: inMemoryUser,
      token,
    };
  }

  static async handleGoogleOAuthCallback(profile: any, tokens: any) {
    const googleId = profile.id || profile.sub || profile.googleId;
    const email = (profile.emails && profile.emails[0] ? profile.emails[0].value : profile.email) || `${googleId}@gmail.com`;
    const name = profile.name || profile.displayName || profile.given_name || email.split('@')[0] || 'User';
    const profileImage = (profile.photos && profile.photos[0] ? profile.photos[0].value : profile.picture) || profile.profileImage || '';

    let user;

    if (isMongoConnected) {
      user = await User.findOneAndUpdate(
        { googleId },
        {
          name,
          email,
          profileImage,
          lastLogin: new Date(),
        },
        { upsert: true, new: true }
      );

      // Save encrypted tokens to GmailConnection
      if (tokens.access_token) {
        await GmailConnection.findOneAndUpdate(
          { userId: user._id },
          {
            userId: user._id,
            googleAccountId: googleId,
            email,
            encryptedAccessToken: encryptToken(tokens.access_token),
            encryptedRefreshToken: tokens.refresh_token ? encryptToken(tokens.refresh_token) : '',
            scopes: tokens.scope ? tokens.scope.split(' ') : [],
            expiresAt: new Date(tokens.expiry_date || Date.now() + 3600000),
            isConnected: true,
          },
          { upsert: true, new: true }
        );
      }
    } else {
      inMemoryUser = {
        _id: 'user-' + googleId,
        googleId,
        name,
        email,
        profileImage,
        createdAt: new Date(),
        lastLogin: new Date(),
      };
      user = inMemoryUser;
    }

    const token = this.generateToken({
      id: user._id.toString(),
      email: user.email,
      name: user.name,
    });

    return { user, token };
  }

  static async getCurrentUser(userId: string) {
    if (!isMongoConnected) {
      return inMemoryUser;
    }
    const user = await User.findById(userId);
    if (user && (!user.name || user.name === 'undefined')) {
      user.name = user.email ? user.email.split('@')[0] : 'User';
      await user.save();
    }
    return user;
  }
}
