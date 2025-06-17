import mongoose, { Document, Schema, Types } from "mongoose";
import { User as IUser } from "@/app/types/user.types";

export interface UserDocument extends Omit<IUser, "_id">, Document {
   _id: Types.ObjectId;
}

const EducationSchema = new Schema({
  course: { 
    type: String, 
    enum: ["btech", "bsc", "others"], 
    required: true 
  },
  collegeName: { 
    type: String, 
    required: true 
  },
  stream: { 
    type: String 
  },
  startYear: { 
    type: Number, 
    required: true 
  },
  endYear: { 
    type: Number, 
    required: true 
  }
}, { _id: false });

const SchoolSchema = new Schema({
  classLevel: { 
    type: String, 
    enum: ["class 12", "class 11", "class 10 or below"], 
    required: true 
  }
}, { _id: false });

const ProfessionalEducationSchema = new Schema({
  collegeName: { 
    type: String, 
    required: true 
  },
  course: { 
    type: String, 
    enum: ["btech", "bsc", "others"], 
    required: true 
  },
  stream: { 
    type: String 
  },
  startYear: { 
    type: Number, 
    required: true 
  },
  endYear: { 
    type: Number, 
    required: true 
  }
}, { _id: false });

const ProfessionalDetailsSchema = new Schema({
  yearsOfExperience: { 
    type: Number, 
    required: true 
  },
  education: { 
    type: ProfessionalEducationSchema, 
    required: true 
  }
}, { _id: false });

const CollegeDetailsSchema = new Schema({
  name: { 
    type: String, 
    required: true 
  },
  course: { 
    type: String, 
    enum: ["btech", "bsc", "others"], 
    required: true 
  },
  stream: { 
    type: String 
  },
  startYear: { 
    type: Number, 
    required: true 
  },
  endYear: { 
    type: Number, 
    required: true 
  }
}, { _id: false });

const UserSchema = new Schema<UserDocument>({
  firstname: { 
    type: String, 
    required: [true, "First name is required"],
    trim: true 
  },
  lastname: { 
    type: String,
    trim: true 
  },
  email: { 
    type: String, 
    required: [true, "Email is required"], 
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email"]
  },
  contact: { 
    type: String, 
    required: [true, "Contact number is required"],
    trim: true,
    match: [/^\+?\d{10,15}$/, "Please enter a valid contact number"]
  },
  city: { 
    type: String, 
    required: [true, "City is required"],
    trim: true 
  },
  gender: { 
    type: String, 
    required: [true, "Gender is required"], 
    enum: {
      values: ["female", "male", "others"],
      message: "Gender must be female, male, or others"
    }
  },
  password: { 
    type: String, 
    required: [true, "Password is required"],
    minlength: [6, "Password must be at least 6 characters long"]
  },
  languages: { 
    type: [String], 
    required: [true, "At least one language must be selected"], 
    enum: {
      values: ["english", "telugu", "hindi", "tamil", "marathi", "french", "japanese"],
      message: "Invalid language selection"
    },
    validate: {
      validator: function(languages: string[]) {
        return languages && languages.length > 0;
      },
      message: "At least one language must be selected"
    }
  },
  type: { 
    type: String, 
    enum: {
      values: ["college student", "school student", "fresher", "working professional"],
      message: "Invalid user type"
    }, 
    required: [true, "User type is required"]
  },
  role: { 
    type: String, 
    enum: {
      values: ["admin", "user"],
      message: "Role must be either admin or user"
    }, 
    default: "user" 
  },
  
  collegeDetails: { 
    type: CollegeDetailsSchema,
    required: false,
    validate: {
      validator: function(this: UserDocument, value: any) {
        if (this.type === "college student") {
          return value && value.name && value.course && value.startYear && value.endYear;
        }
        return true;
      },
      message: "College details are required for college students"
    }
  },
  
  schoolDetails: { 
    type: SchoolSchema,
    required: false,
    validate: {
      validator: function(this: UserDocument, value: any) {
        if (this.type === "school student") {
          return value && value.classLevel;
        }
        return true;
      },
      message: "School details are required for school students"
    }
  },
  
  professionalDetails: {
    type: ProfessionalDetailsSchema,
    required: false,
    validate: {
      validator: function(this: UserDocument, value: any) {
        if (this.type === "fresher" || this.type === "working professional") {
          return value && 
                 (value.yearsOfExperience !== undefined && value.yearsOfExperience !== null) && 
                 value.education && 
                 value.education.collegeName && 
                 value.education.course;
        }
        return true;
      },
      message: "Professional details are required for freshers and working professionals"
    }
  },
  
  areaInterest: { 
    type: String, 
    required: false,
    trim: true 
  }, 
  careerInterest: { 
    type: [String], 
    required: false, 
    enum: {
      values: [
        "software development", 
        "data science", 
        "ui / ux", 
        "marketing", 
        "video making / editing", 
        "software testing", 
        "graphic design", 
        "python development", 
        "web development", 
        "programming", 
        "client servicing", 
        "data entry", 
        "teaching"
      ],
      message: "Invalid career interest selection"
    }
  },
  typeOfWork: { 
    type: String, 
    required: [true, "Type of work is required"], 
    enum: {
      values: ["internship", "job"],
      message: "Type of work must be either internship or job"
    }
  },
  preferredLocation: { 
    type: String, 
    enum: {
      values: ["work from home", "in-office"],
      message: "Preferred location must be either work from home or in-office"
    }, 
    required: [true, "Preferred location is required"]
  },
}, { 
  timestamps: true,
});

// UserSchema.index({ email: 1 });
UserSchema.index({ type: 1 });
UserSchema.index({ createdAt: -1 });

UserSchema.pre('validate', function(this: UserDocument) {
  if (this.collegeDetails && this.collegeDetails.startYear && this.collegeDetails.endYear) {
    if (this.collegeDetails.startYear >= this.collegeDetails.endYear) {
      this.invalidate('collegeDetails.endYear', 'End year must be after start year');
    }
  }
  
  if (this.professionalDetails && 
      this.professionalDetails.education && 
      this.professionalDetails.education.startYear && 
      this.professionalDetails.education.endYear) {
    if (this.professionalDetails.education.startYear >= this.professionalDetails.education.endYear) {
      this.invalidate('professionalDetails.education.endYear', 'Education end year must be after start year');
    }
  }
});

const User = (mongoose.models.User as mongoose.Model<UserDocument>) || 
             mongoose.model<UserDocument>("User", UserSchema);

export default User;