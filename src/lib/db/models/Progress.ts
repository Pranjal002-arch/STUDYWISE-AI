import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISubjectProgress {
  subject: string;
  quizScores: number[];
  interviewScores: number[];
  completedModules: string[];
  lastUpdated: Date;
}

export interface IProgress extends Document {
  userId: mongoose.Types.ObjectId;
  subjects: ISubjectProgress[];
  updatedAt: Date;
}

const SubjectProgressSchema = new Schema<ISubjectProgress>({
  subject:          { type: String, required: true },
  quizScores:       { type: [Number], default: [] },
  interviewScores:  { type: [Number], default: [] },
  completedModules: { type: [String], default: [] },
  lastUpdated:      { type: Date, default: Date.now },
}, { _id: false });

const ProgressSchema = new Schema<IProgress>({
  userId:    { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  subjects:  { type: [SubjectProgressSchema], default: [] },
  updatedAt: { type: Date, default: Date.now },
});

const Progress: Model<IProgress> = mongoose.models.Progress || mongoose.model<IProgress>('Progress', ProgressSchema);
export default Progress;
