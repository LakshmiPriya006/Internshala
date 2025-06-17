import mongoose, { Schema, Document } from 'mongoose';

export interface EmployerType extends Document {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  mobile: string;
}

const EmployerSchema: Schema = new Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  mobile: { type: String, required: true },
  role: { type: String, default: 'employer' }
});


const Employer = mongoose.models.Employer || mongoose.model<EmployerType>('Employer', EmployerSchema);
export default Employer;