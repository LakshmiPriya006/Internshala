import mongoose from 'mongoose';

const ApplicationSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  jobId: { type: String, required: true },
  coverLetter: { type: String, maxLength: 1000 },
  experience: { type: String, maxLength: 500 },
  appliedAt: { type: Date, default: Date.now },
  status: { 
    type: String, 
    enum: ['pending', 'reviewed', 'accepted', 'rejected'], 
    default: 'pending' 
  }
});

export default mongoose.models.Application || mongoose.model('Application', ApplicationSchema);
