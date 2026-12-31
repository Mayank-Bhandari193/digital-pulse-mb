import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    business: { type: String, trim: true, maxlength: 140, default: '' },
    service: { type: String, required: true, trim: true, maxlength: 160 },
    plan: { type: String, trim: true, maxlength: 160, default: '' },
    urgent: { type: Boolean, default: false },
    message: { type: String, trim: true, maxlength: 2000, default: '' },
    source: { type: String, trim: true, default: 'website-contact' },
    status: {
      type: String,
      enum: ['new', 'contacted', 'in-progress', 'completed'],
      default: 'new'
    }
  },
  { timestamps: true }
);

export const Inquiry =
  mongoose.models.Inquiry || mongoose.model('Inquiry', inquirySchema);
