import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { SchemaTypes, Types } from 'mongoose';

@Schema()
export class User {
  @Prop({ type: SchemaTypes.ObjectId, auto: true })
  _id: Types.ObjectId;

  @Prop()
  email: string;

  @Prop()
  refreshToken: string;

  @Prop()
  password: string;

  @Prop({ type: Object })
  googleTokens?: {
    accessToken: string;
    refreshToken?: string;
    scope: string;
    tokenType: string;
    expiryDate?: number;
  };
}

export const UserSchema = SchemaFactory.createForClass(User);
