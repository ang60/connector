import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';

export interface GoogleTokens {
  access_token: string;
  refresh_token?: string;
  scope: string;
  token_type: string;
  expiry_date?: number;
}

@Injectable()
export class GoogleTokenService {
  constructor(private readonly usersService: UsersService) {}

  /**
   * Store Google OAuth tokens for a user
   */
  async storeTokens(userId: string, tokens: GoogleTokens): Promise<void> {
    try {
      await this.usersService.updateUser(
        { _id: userId },
        {
          $set: {
            googleTokens: {
              accessToken: tokens.access_token,
              refreshToken: tokens.refresh_token,
              scope: tokens.scope,
              tokenType: tokens.token_type,
              expiryDate: tokens.expiry_date,
            },
          },
        },
      );
    } catch (error) {
      throw new Error(`Failed to store Google tokens: ${error.message}`);
    }
  }

  /**
   * Get Google OAuth tokens for a user
   */
  async getTokens(userId: string): Promise<GoogleTokens | null> {
    try {
      const user = await this.usersService.getUser({ _id: userId });
      if (!user.googleTokens) {
        return null;
      }

      return {
        access_token: user.googleTokens.accessToken,
        refresh_token: user.googleTokens.refreshToken,
        scope: user.googleTokens.scope,
        token_type: user.googleTokens.tokenType,
        expiry_date: user.googleTokens.expiryDate,
      };
    } catch (error) {
      throw new Error(`Failed to get Google tokens: ${error.message}`);
    }
  }

  /**
   * Check if user has valid Google tokens
   */
  async hasValidTokens(userId: string): Promise<boolean> {
    try {
      const tokens = await this.getTokens(userId);
      if (!tokens) {
        return false;
      }

      // Check if token is expired (with 5 minute buffer)
      if (tokens.expiry_date && Date.now() > tokens.expiry_date - 300000) {
        return false;
      }

      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Update access token (used after refresh)
   */
  async updateAccessToken(userId: string, accessToken: string, expiryDate?: number): Promise<void> {
    try {
      await this.usersService.updateUser(
        { _id: userId },
        {
          $set: {
            'googleTokens.accessToken': accessToken,
            ...(expiryDate && { 'googleTokens.expiryDate': expiryDate }),
          },
        },
      );
    } catch (error) {
      throw new Error(`Failed to update access token: ${error.message}`);
    }
  }
}
