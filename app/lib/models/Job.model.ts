import mongoose from 'mongoose';

const JobSchema = new mongoose.Schema({
  role: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, required: true },
  salary: {
    stipend: { type: Number },                 
    min: { type: Number },                     
    max: { type: Number },                     
    currency: { type: String },                
    type: { type: String }                     
  },
  duration: { type: String },              
  experience: { type: String },
  startDate: { type: String, required: true },
  applyBy: { type: String, required: true },
  skills: { type: [String], required: true },
  jobType: { type: String, enum: ["Job", "Internship"], required: true },
  postedDate: { type: String, required: true },
  employerEmail: { type: String }
});


const Job = mongoose.models.Job || mongoose.model('Job', JobSchema);
export default Job;
