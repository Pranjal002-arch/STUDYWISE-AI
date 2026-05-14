import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  resetOtp?: string;
  resetOtpExpiry?: Date;
}

const UserSchema = new Schema<IUser>({
  name:           { type: String, required: true, trim: true },
  email:          { type: String, required: true, unique: true, lowercase: true, trim: true },
  password:       { type: String, required: true },
  createdAt:      { type: Date, default: Date.now },
  resetOtp:       { type: String },
  resetOtpExpiry: { type: Date },
});

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
export default User;
