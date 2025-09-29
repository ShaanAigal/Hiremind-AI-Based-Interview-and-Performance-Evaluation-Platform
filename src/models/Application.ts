// src/models/Application.ts
import mongoose from 'mongoose';

const ApplicationSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  candidateName: { type: String, required: true },
  candidateEmail: { type: String, required: true },
  resumeUrl: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'Reviewed', 'Rejected'], default: 'Pending' },
}, {
  timestamps: true,
});

export default mongoose.models.Application || mongoose.model('Application', ApplicationSchema);