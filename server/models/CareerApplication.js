import mongoose from 'mongoose';

const careerApplicationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    email: { type: String, trim: true, lowercase: true, maxlength: 160, default: '' },
    role: { type: String, required: true, trim: true, maxlength: 140 },
    experience: { type: String, required: true, trim: true, maxlength: 120 },
    city: { type: String, trim: true, maxlength: 100, default: 'Remote / Delhi NCR' },
    portfolio: { type: String, required: true, trim: true, maxlength: 400 },
    note: { type: String, required: true, trim: true, maxlength: 2000 },
    status: {
      type: String,
      enum: ['new', 'shortlisted', 'reviewed', 'archived'],
      default: 'new'
    }
  },
  { timestamps: true }
);

export const CareerApplication =
  mongoose.models.CareerApplication ||
  mongoose.model('CareerApplication', careerApplicationSchema);
