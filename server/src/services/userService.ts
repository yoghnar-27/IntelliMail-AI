import { User } from '../models/User';
import { isMongoConnected } from '../config/db';

export class UserService {
  static async getUserById(userId: string) {
    if (!isMongoConnected) {
      return {
        _id: userId,
        name: 'Demo IntelliMail User',
        email: 'demo@intellimail.io',
        profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      };
    }
    return await User.findById(userId);
  }
}
