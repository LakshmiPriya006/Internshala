// // import { NextResponse } from "next/server";
// // import bcrypt from "bcryptjs";
// // import { connectToDatabase } from "@/app/lib/db";
// // import User from "@/app/lib/models/User.model";

// // export async function POST(req: Request) {
// //   try {
// //     await connectToDatabase();
// //     const body = await req.json();

// //     const { firstname, lastname, email, contact, city, gender, password, languages, type, role,
// //       collegeDetails, schoolDetails, professionalDetails, areaInterest, careerInterest, typeOfWork, preferredLocation } = body;

// //     // Check if user exists
// //     const existingUser = await User.findOne({ email });
// //     if (existingUser) {
// //       return NextResponse.json({ message: "User already exists!!!", type: "warning" }, { status: 400 });
// //     }

// //     // Hash Password
// //     const hashedPassword = await bcrypt.hash(password, 10);

// //     // Build dynamic details based on 'type'
// //     let userDetails: any = {
// //       firstname,
// //       lastname,
// //       email,
// //       contact,
// //       city,
// //       gender,
// //       password: hashedPassword,
// //       languages,
// //       type,
// //       role,
// //       areaInterest,
// //       careerInterest,
// //       typeOfWork,
// //       preferredLocation
// //     };

// //     if (type === "college student") {
// //       userDetails.collegeDetails = collegeDetails;
// //     } else if (type === "school student") {
// //       userDetails.schoolDetails = schoolDetails;
// //     } else if (type === "fresher" || type === "working professional") {
// //       userDetails.professionalDetails = professionalDetails;
// //     }

// //     console.log("User details to save:", userDetails);

// //     // Save user
// //     const newUser = new User(userDetails);
// //     await newUser.save();

// //     return NextResponse.json({ message: "User registered successfully" }, { status: 201 });

// //   } catch (error) {
// //     console.error("Registration error:", error);
// //     return NextResponse.json({ message: "Server error" }, { status: 500 });
// //   }
// // }

// // app/api/auth/register/route.ts
// import { NextRequest, NextResponse } from "next/server";
// import bcrypt from "bcryptjs";
// import { connectToDatabase } from "@/app/lib/db";
// import User, { UserDocument } from "@/app/lib/models/User.model";
// import { RegisterRequest, ApiResponse } from "@/app/types/user.types";

// interface ValidationError {
//   field: string;
//   message: string;
// }

// // Validation helper functions
// const validateEmail = (email: string): boolean => {
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   return emailRegex.test(email);
// };

// const validateContact = (contact: string): boolean => {
//   const cleanContact = contact.replace(/\s/g, '');
//   return /^\+?\d{10,15}$/.test(cleanContact);
// };

// const validatePassword = (password: string): boolean => {
//   return typeof password === "string" && password.length >= 6;
// };

// const validateRequiredFields = (body: RegisterRequest): ValidationError[] => {
//   const errors: ValidationError[] = [];
  
//   if (!body.firstname?.trim()) {
//     errors.push({ field: 'firstname', message: 'First name is required' });
//   }
  
//   if (!body.email?.trim()) {
//     errors.push({ field: 'email', message: 'Email is required' });
//   } else if (!validateEmail(body.email)) {
//     errors.push({ field: 'email', message: 'Invalid email format' });
//   }
  
//   if (!body.contact?.trim()) {
//     errors.push({ field: 'contact', message: 'Contact number is required' });
//   } else if (!validateContact(body.contact)) {
//     errors.push({ field: 'contact', message: 'Invalid contact number format' });
//   }
  
//   if (!body.city?.trim()) {
//     errors.push({ field: 'city', message: 'City is required' });
//   }
  
//   if (!body.gender) {
//     errors.push({ field: 'gender', message: 'Gender is required' });
//   }
  
//   if (!body.password) {
//     errors.push({ field: 'password', message: 'Password is required' });
//   } else if (!validatePassword(body.password)) {
//     errors.push({ field: 'password', message: 'Password must be at least 6 characters long' });
//   }
  
//   if (!Array.isArray(body.languages) || body.languages.length === 0) {
//     errors.push({ field: 'languages', message: 'At least one language must be selected' });
//   }
  
//   if (!body.type) {
//     errors.push({ field: 'type', message: 'User type is required' });
//   }
  
//   if (!body.typeOfWork) {
//     errors.push({ field: 'typeOfWork', message: 'Type of work is required' });
//   }
  
//   if (!body.preferredLocation) {
//     errors.push({ field: 'preferredLocation', message: 'Preferred location is required' });
//   }
  
//   return errors;
// };

// const validateConditionalFields = (body: RegisterRequest): ValidationError[] => {
//   const errors: ValidationError[] = [];
  
//   if (body.type === "college student") {
//     if (!body.collegeDetails?.name?.trim()) {
//       errors.push({ field: 'collegeDetails.name', message: 'College name is required for college students' });
//     }
//     if (!body.collegeDetails?.course) {
//       errors.push({ field: 'collegeDetails.course', message: 'Course is required for college students' });
//     }
//     if (!body.collegeDetails?.stream?.trim()) {
//       errors.push({ field: 'collegeDetails.stream', message: 'Stream is required for college students' });
//     }
//     if (!body.collegeDetails?.startYear) {
//       errors.push({ field: 'collegeDetails.startYear', message: 'Start year is required for college students' });
//     }
//     if (!body.collegeDetails?.endYear) {
//       errors.push({ field: 'collegeDetails.endYear', message: 'End year is required for college students' });
//     }
    
//     // Validate year logic
//     if (body.collegeDetails?.startYear && body.collegeDetails?.endYear) {
//       const startYear = parseInt(body.collegeDetails.startYear.toString());
//       const endYear = parseInt(body.collegeDetails.endYear.toString());
//       if (startYear >= endYear) {
//         errors.push({ field: 'collegeDetails.endYear', message: 'End year must be after start year' });
//       }
//     }
//   } 
//   else if (body.type === "school student") {
//     if (!body.schoolDetails?.classLevel) {
//       errors.push({ field: 'schoolDetails.classLevel', message: 'Class level is required for school students' });
//     }
//   } 
//   else if (body.type === "fresher" || body.type === "working professional") {
//     if (body.professionalDetails?.yearsOfExperience === undefined || body.professionalDetails?.yearsOfExperience === null) {
//       errors.push({ field: 'professionalDetails.yearsOfExperience', message: 'Years of experience is required' });
//     }
//     if (!body.professionalDetails?.education?.collegeName?.trim()) {
//       errors.push({ field: 'professionalDetails.education.collegeName', message: 'College name is required for professionals' });
//     }
//     if (!body.professionalDetails?.education?.course) {
//       errors.push({ field: 'professionalDetails.education.course', message: 'Course is required for professionals' });
//     }
//     if (!body.professionalDetails?.education?.stream?.trim()) {
//       errors.push({ field: 'professionalDetails.education.stream', message: 'Stream is required for professionals' });
//     }
//     if (!body.professionalDetails?.education?.startYear) {
//       errors.push({ field: 'professionalDetails.education.startYear', message: 'Start year is required for professionals' });
//     }
//     if (!body.professionalDetails?.education?.endYear) {
//       errors.push({ field: 'professionalDetails.education.endYear', message: 'End year is required for professionals' });
//     }
    
//     // Validate year logic for professional education
//     if (body.professionalDetails?.education?.startYear && body.professionalDetails?.education?.endYear) {
//       const startYear = parseInt(body.professionalDetails.education.startYear.toString());
//       const endYear = parseInt(body.professionalDetails.education.endYear.toString());
//       if (startYear >= endYear) {
//         errors.push({ field: 'professionalDetails.education.endYear', message: 'Education end year must be after start year' });
//       }
//     }
//   }
  
//   return errors;
// };

// export async function POST(req: NextRequest): Promise<NextResponse<ApiResponse>> {
//   try {
//     await connectToDatabase();
    
//     const body: RegisterRequest = await req.json();

//     // Validate required fields
//     const requiredFieldErrors = validateRequiredFields(body);
//     if (requiredFieldErrors.length > 0) {
//       return NextResponse.json({ 
//         message: "Please fix the following validation errors", 
//         errors: requiredFieldErrors.map(err => err.message),
//         type: "error" 
//       }, { status: 400 });
//     }

//     // Validate conditional fields
//     const conditionalFieldErrors = validateConditionalFields(body);
//     if (conditionalFieldErrors.length > 0) {
//       return NextResponse.json({ 
//         message: "Please complete all required fields", 
//         errors: conditionalFieldErrors.map(err => err.message),
//         type: "error" 
//       }, { status: 400 });
//     }

//     // Check if user exists
//     const existingUser = await User.findOne({ 
//       email: body.email.toLowerCase().trim() 
//     });
    
//     if (existingUser) {
//       return NextResponse.json({ 
//         message: "An account with this email already exists!", 
//         type: "warning" 
//       }, { status: 400 });
//     }

//     // Hash Password
//     const hashedPassword = await bcrypt.hash(body.password, 12);
//     const allowedLanguages = ["english", "telugu", "hindi", "tamil", "marathi", "french", "japanese"] as const;

//     // Build user details with proper data transformation
//     const userDetails: Partial<UserDocument> = {
//       firstname: body.firstname.trim(),
//       lastname: body.lastname?.trim() || "",
//       email: body.email.toLowerCase().trim(),
//       contact: body.contact.trim(),
//       city: body.city.trim(),
//       gender: body.gender,
//       password: hashedPassword,
//       languages: Array.isArray(body.languages)
//   ? body.languages.filter((lang): lang is typeof allowedLanguages[number] =>
//       allowedLanguages.includes(lang as typeof allowedLanguages[number])
//     )
//   : [],
//       type: body.type,
//       role: body.role || "user",
//       areaInterest: body.areaInterest?.trim() || "",
//       careerInterest: Array.isArray(body.careerInterest)
//         ? body.careerInterest.filter((interest): interest is (
//             "software development" | "data science" | "ui / ux" | "marketing" | "video making / editing" | "software testing" | "graphic design" | "python development" | "web development" | "programming" | "client servicing" | "data entry" | "teaching"
//           ) =>
//             [
//               "software development", "data science", "ui / ux", "marketing", "video making / editing",
//               "software testing", "graphic design", "python development", "web development", "programming",
//               "client servicing", "data entry", "teaching"
//             ].includes(interest)
//           )
//         : [],
//       typeOfWork: body.typeOfWork,
//       preferredLocation: body.preferredLocation
//     };

//     // Add conditional details based on 'type' with proper field mapping
//     if (body.type === "college student" && body.collegeDetails) {
//       userDetails.collegeDetails = {
//         name: body.collegeDetails.name.trim(),
//         course: body.collegeDetails.course,
//         stream: body.collegeDetails.stream?.trim() || "",
//         startYear: parseInt(body.collegeDetails.startYear.toString()),
//         endYear: parseInt(body.collegeDetails.endYear.toString())
//       };
//     } 
//     else if (body.type === "school student" && body.schoolDetails) {
//       userDetails.schoolDetails = {
//         classLevel: body.schoolDetails.classLevel
//       };
//     } 
//     else if ((body.type === "fresher" || body.type === "working professional") && body.professionalDetails) {
//       userDetails.professionalDetails = {
//         yearsOfExperience: parseInt(body.professionalDetails.yearsOfExperience.toString()),
//         education: {
//           collegeName: body.professionalDetails.education.collegeName.trim(),
//           course: body.professionalDetails.education.course,
//           stream: body.professionalDetails.education.stream?.trim() || "",
//           startYear: parseInt(body.professionalDetails.education.startYear.toString()),
//           endYear: parseInt(body.professionalDetails.education.endYear.toString())
//         }
//       };
//     }

//     console.log("User details to save:", JSON.stringify(userDetails, null, 2));

//     // Create and save user
//     const newUser = new User(userDetails);
//     await newUser.save();

//     return NextResponse.json({ 
//       message: "Registration successful! Welcome aboard!",
//       type: "success",
//       userId: newUser._id?.toString()
//     }, { status: 201 });

//   } catch (error: any) {
//     console.error("Registration error:", error);
    
//     // Handle mongoose validation errors
//     if (error.name === 'ValidationError') {
//       const errors = Object.values(error.errors).map((err: any) => err.message);
//       return NextResponse.json({ 
//         message: "Please fix the validation errors", 
//         errors,
//         type: "error" 
//       }, { status: 400 });
//     }
    
//     // Handle duplicate key errors
//     if (error.code === 11000) {
//       const field = Object.keys(error.keyPattern || {})[0];
//       const message = field === 'email' 
//         ? "An account with this email already exists" 
//         : "This information is already registered";
      
//       return NextResponse.json({ 
//         message,
//         type: "warning" 
//       }, { status: 400 });
//     }

//     // Handle cast errors (invalid ObjectId, etc.)
//     if (error.name === 'CastError') {
//       return NextResponse.json({ 
//         message: "Invalid data format provided", 
//         type: "error" 
//       }, { status: 400 });
//     }

//     return NextResponse.json({ 
//       message: "Something went wrong. Please try again later.", 
//       type: "error",
//       error: error.message
//     }, { status: 500 });
//   }
// }

import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/app/lib/db";
import User, { UserDocument } from "@/app/lib/models/User.model";
import { RegisterRequest, ApiResponse } from "@/app/types/user.types";

interface ValidationError {
  field: string;
  message: string;
}

const allowedLanguages = ["english", "telugu", "hindi", "tamil", "marathi", "french", "japanese"] as const;
const allowedCareers = [
  "software development", "data science", "ui / ux", "marketing", "video making / editing",
  "software testing", "graphic design", "python development", "web development", "programming",
  "client servicing", "data entry", "teaching"
] as const;

// Helper: convert empty strings to undefined or appropriate type
function parseNumber(value: any) {
  return value === "" || value === undefined || value === null ? undefined : parseInt(value.toString());
}
function parseString(value: any) {
  return value === "" || value === undefined || value === null ? undefined : value.toString().trim();
}
function parseArray<T>(arr: any, allowed: readonly T[]): T[] {
  if (!Array.isArray(arr)) return [];
  return arr.filter((v): v is T => allowed.includes(v));
}

// Validation helpers: keep as before

const validateEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const validateContact = (contact: string): boolean => /^\+?\d{10,15}$/.test(contact.replace(/\s/g, ''));
const validatePassword = (password: string): boolean => typeof password === "string" && password.length >= 6;

// Always return [{field, message}] for frontend UX
const validateRequiredFields = (body: RegisterRequest): ValidationError[] => {
  const errors: ValidationError[] = [];
  if (!body.firstname?.trim()) errors.push({ field: "firstname", message: "First name is required" });
  if (!body.email?.trim()) errors.push({ field: "email", message: "Email is required" });
  else if (!validateEmail(body.email)) errors.push({ field: "email", message: "Invalid email format" });
  if (!body.contact?.trim()) errors.push({ field: "contact", message: "Contact number is required" });
  else if (!validateContact(body.contact)) errors.push({ field: "contact", message: "Invalid contact number format" });
  if (!body.city?.trim()) errors.push({ field: "city", message: "City is required" });
  if (!body.gender) errors.push({ field: "gender", message: "Gender is required" });
  if (!body.password) errors.push({ field: "password", message: "Password is required" });
  else if (!validatePassword(body.password)) errors.push({ field: "password", message: "Password must be at least 6 characters long" });
  if (!Array.isArray(body.languages) || body.languages.length === 0) errors.push({ field: "languages", message: "At least one language must be selected" });
  if (!body.type) errors.push({ field: "type", message: "User type is required" });
  if (!body.typeOfWork) errors.push({ field: "typeOfWork", message: "Type of work is required" });
  if (!body.preferredLocation) errors.push({ field: "preferredLocation", message: "Preferred location is required" });
  return errors;
};

const validateConditionalFields = (body: RegisterRequest): ValidationError[] => {
  const errors: ValidationError[] = [];
  // College student
  if (body.type === "college student") {
    if (!body.collegeDetails?.name?.trim()) errors.push({ field: "collegeDetails.name", message: "College name is required for college students" });
    if (!body.collegeDetails?.course) errors.push({ field: "collegeDetails.course", message: "Course is required for college students" });
    if (!body.collegeDetails?.stream?.trim()) errors.push({ field: "collegeDetails.stream", message: "Stream is required for college students" });
    if (!body.collegeDetails?.startYear) errors.push({ field: "collegeDetails.startYear", message: "Start year is required for college students" });
    if (!body.collegeDetails?.endYear) errors.push({ field: "collegeDetails.endYear", message: "End year is required for college students" });
    if (body.collegeDetails?.startYear && body.collegeDetails?.endYear) {
      const start = parseNumber(body.collegeDetails.startYear);
      const end = parseNumber(body.collegeDetails.endYear);
      if (start !== undefined && end !== undefined && start >= end) {
        errors.push({ field: "collegeDetails.endYear", message: "End year must be after start year" });
      }
    }
  }
  // School student
  if (body.type === "school student") {
    if (!body.schoolDetails?.classLevel) errors.push({ field: "schoolDetails.classLevel", message: "Class level is required for school students" });
  }
  // Fresher or working professional
  if (body.type === "fresher" || body.type === "working professional") {
    if (body.professionalDetails?.yearsOfExperience === undefined || body.professionalDetails?.yearsOfExperience === null) {
      errors.push({ field: "professionalDetails.yearsOfExperience", message: "Years of experience is required" });
    }
    if (!body.professionalDetails?.education?.collegeName?.trim()) errors.push({ field: "professionalDetails.education.collegeName", message: "College name is required for professionals" });
    if (!body.professionalDetails?.education?.course) errors.push({ field: "professionalDetails.education.course", message: "Course is required for professionals" });
    if (!body.professionalDetails?.education?.stream?.trim()) errors.push({ field: "professionalDetails.education.stream", message: "Stream is required for professionals" });
    if (!body.professionalDetails?.education?.startYear) errors.push({ field: "professionalDetails.education.startYear", message: "Start year is required for professionals" });
    if (!body.professionalDetails?.education?.endYear) errors.push({ field: "professionalDetails.education.endYear", message: "End year is required for professionals" });
    if (body.professionalDetails?.education?.startYear && body.professionalDetails?.education?.endYear) {
      const start = parseNumber(body.professionalDetails.education.startYear);
      const end = parseNumber(body.professionalDetails.education.endYear);
      if (start !== undefined && end !== undefined && start >= end) {
        errors.push({ field: "professionalDetails.education.endYear", message: "Education end year must be after start year" });
      }
    }
  }
  return errors;
};

export async function POST(req: NextRequest): Promise<NextResponse<ApiResponse>> {
  try {
    await connectToDatabase();
    // --- Parse and normalize ---
    let rawBody: RegisterRequest = await req.json();

    // Normalize all fields
    const firstname = parseString(rawBody.firstname) || "";
    const lastname = parseString(rawBody.lastname) || "";
    const email = parseString(rawBody.email) || "";
    const contact = parseString(rawBody.contact) || "";
    const city = parseString(rawBody.city) || "";
    const gender = parseString(rawBody.gender) as "male" | "female" | "others";
    const password = rawBody.password ?? "";
    const languages = parseArray(rawBody.languages, allowedLanguages);
    const type = parseString(rawBody.type) as "college student" | "school student" | "fresher" | "working professional";
    const areaInterest = parseString(rawBody.areaInterest) || "";
    const careerInterest = parseArray(rawBody.careerInterest, allowedCareers);
    const typeOfWork = parseString(rawBody.typeOfWork) as "internship" | "job";
    const preferredLocation = parseString(rawBody.preferredLocation) as "work from home" | "in-office";
    let collegeDetails = undefined, schoolDetails = undefined, professionalDetails = undefined;

    // --- Fix: handle details objects, converting empty/strings to undefined or proper types ---
    if (type === "college student" && rawBody.collegeDetails) {
      const startYear = parseNumber(rawBody.collegeDetails.startYear);
      const endYear = parseNumber(rawBody.collegeDetails.endYear);
      if (typeof startYear === "number" && typeof endYear === "number") {
        collegeDetails = {
          name: parseString(rawBody.collegeDetails.name) || "",
          course: parseString(rawBody.collegeDetails.course) as "btech" | "bsc" | "others",
          stream: parseString(rawBody.collegeDetails.stream) || "",
          startYear,
          endYear
        };
      }
    }
    if (type === "school student" && rawBody.schoolDetails) {
      schoolDetails = {
        classLevel: parseString(rawBody.schoolDetails.classLevel) as "class 12" | "class 11" | "class 10 or below"
      };
    }
    if (
      (type === "fresher" || type === "working professional") &&
      rawBody.professionalDetails &&
      rawBody.professionalDetails.yearsOfExperience !== undefined &&
      rawBody.professionalDetails.yearsOfExperience !== null &&
      rawBody.professionalDetails.education &&
      rawBody.professionalDetails.education.startYear !== undefined &&
      rawBody.professionalDetails.education.endYear !== undefined
    ) {
      professionalDetails = {
        yearsOfExperience: parseNumber(rawBody.professionalDetails.yearsOfExperience) as number,
        education: {
          collegeName: parseString(rawBody.professionalDetails.education.collegeName) || "",
          course: parseString(rawBody.professionalDetails.education.course) as "btech" | "bsc" | "others",
          stream: parseString(rawBody.professionalDetails.education.stream) || "",
          startYear: parseNumber(rawBody.professionalDetails.education.startYear) as number,
          endYear: parseNumber(rawBody.professionalDetails.education.endYear) as number
        }
      };
    }

    // Build normalized body for validation
    const normalizedBody: RegisterRequest = {
      firstname, lastname, email, contact, city, gender, password,
      languages, type, areaInterest, careerInterest, typeOfWork, preferredLocation,
      collegeDetails, schoolDetails, professionalDetails,
      role: rawBody.role === "admin" ? "admin" : "user" // defaults to user
    };

    // --- Validation ---
    const requiredFieldErrors = validateRequiredFields(normalizedBody);
    const conditionalFieldErrors = validateConditionalFields(normalizedBody);
    const allErrors = [...requiredFieldErrors, ...conditionalFieldErrors];
    if (allErrors.length > 0) {
      return NextResponse.json({
        message: "Please fix the following validation errors",
        errors: allErrors.map(e => e.message),
        type: "error"
      }, { status: 400 });
    }
    await connectToDatabase();
    // --- Check for duplicate email ---
    const existingUser = await User.findOne({ email: normalizedBody.email.toLowerCase().trim() });
    if (existingUser) {
      return NextResponse.json({
        message: "An account with this email already exists!",
        errors: ["An account with this email already exists!"],
        type: "warning"
      }, { status: 400 });
    }

    // --- Hash password ---
    const hashedPassword = await bcrypt.hash(normalizedBody.password, 12);

    // --- Prepare user for DB ---
    const userDetails: Partial<UserDocument> = {
      firstname,
      lastname,
      email: email.toLowerCase(),
      contact,
      city,
      gender,
      password: hashedPassword,
      languages,
      type,
      role: normalizedBody.role || "user",
      areaInterest,
      careerInterest,
      typeOfWork,
      preferredLocation,
      ...(collegeDetails ? { collegeDetails } : {}),
      ...(schoolDetails ? { schoolDetails } : {}),
      ...(professionalDetails ? { professionalDetails } : {})
    };

    // --- Create and save ---
    const newUser = new User(userDetails);
    await newUser.save();

    return NextResponse.json({
      message: "Registration successful! Welcome aboard!",
      type: "success",
      userId: newUser._id?.toString()
    }, { status: 201 });

  } catch (error: any) {
    // --- Return errors in field:message[] format for frontend ---
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map((err: any) => err.message);
      return NextResponse.json({
        message: "Please fix the validation errors",
        errors,
        type: "error"
      }, { status: 400 });
    }
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern || {})[0];
      const message = field === 'email'
        ? "An account with this email already exists"
        : "This information is already registered";
      return NextResponse.json({
        message,
        errors: [message],
        type: "warning"
      }, { status: 400 });
    }
    if (error.name === 'CastError') {
      return NextResponse.json({
        message: "Invalid data format provided",
        errors: [error.message],
        type: "error"
      }, { status: 400 });
    }
    return NextResponse.json({
      message: "Something went wrong. Please try again later.",
      errors: [error.message],
      type: "error"
    }, { status: 500 });
  }
}