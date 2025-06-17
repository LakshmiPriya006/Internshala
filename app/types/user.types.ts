// types/user.types.ts

export interface CollegeDetails {
  name: string;
  course: "btech" | "bsc" | "others";
  stream: string;
  startYear: number;
  endYear: number;
}

export interface SchoolDetails {
  classLevel: "class 12" | "class 11" | "class 10 or below";
}

export interface ProfessionalEducation {
  collegeName: string;
  course: "btech" | "bsc" | "others";
  stream: string;
  startYear: number;
  endYear: number;
}

export interface ProfessionalDetails {
  yearsOfExperience: number;
  education: ProfessionalEducation;
}

export interface User {
  _id?: string;
  firstname: string;
  lastname?: string;
  email: string;
  contact: string;
  city: string;
  gender: "female" | "male" | "others";
  password: string;
  languages: ("english" | "telugu" | "hindi" | "tamil" | "marathi" | "french" | "japanese")[];
  type: "college student" | "school student" | "fresher" | "working professional";
  role: "admin" | "user";
  
  // Conditional fields
  collegeDetails?: CollegeDetails;
  schoolDetails?: SchoolDetails;
  professionalDetails?: ProfessionalDetails;
  
  areaInterest?: string;
  careerInterest?: (
    "software development" | 
    "data science" | 
    "ui / ux" | 
    "marketing" | 
    "video making / editing" | 
    "software testing" | 
    "graphic design" | 
    "python development" | 
    "web development" | 
    "programming" | 
    "client servicing" | 
    "data entry" | 
    "teaching"
  )[];
  typeOfWork: "internship" | "job";
  preferredLocation: "work from home" | "in-office";
  
  createdAt?: Date;
  updatedAt?: Date;
}

// Request/Response types
export interface RegisterRequest {
  firstname: string;
  lastname?: string;
  email: string;
  contact: string;
  city: string;
  gender: "female" | "male" | "others";
  password: string;
  languages: string[];
  type: "college student" | "school student" | "fresher" | "working professional";
  role?: "admin" | "user";
  collegeDetails?: CollegeDetails;
  schoolDetails?: SchoolDetails;
  professionalDetails?: ProfessionalDetails;
  areaInterest?: string;
  careerInterest?: string[];
  typeOfWork: "internship" | "job";
  preferredLocation: "work from home" | "in-office";
}

export interface ApiResponse {
  message: string;
  type: "success" | "error" | "warning";
  errors?: string[];
  userId?: string;
}

// Frontend form types
export interface FormData {
  firstname: string;
  lastname: string;
  email: string;
  contact: string;
  city: string;
  gender: string;
  languages: string[];
  type: string;
  areaInterest: string;
  careerInterest: string[];
  typeOfWork: string;
  preferredLocation: string;
  collegeDetails: {
    name: string;
    course: string;
    stream: string;
    startYear: string;
    endYear: string;
  };
  schoolDetails: {
    classLevel: string;
  };
  professionalDetails: {
    yearsOfExperience: string;
    education: {
      collegeName: string;
      course: string;
      stream: string;
      startYear: string;
      endYear: string;
    };
  };
}