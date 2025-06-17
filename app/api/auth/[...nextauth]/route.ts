// import NextAuth from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";
// import { connectToDatabase } from "@/app/lib/db";
// import Employer from "@/app/lib/models/Employer.model";
// import User from "@/app/lib/models/User.model"; // Assume you have a User model too
// import bcrypt from "bcryptjs";

// export const authOptions = {
//   providers: [
//     CredentialsProvider({
//       name: "Unified Credentials",
//       credentials: {
//         email: { label: "Email", type: "text" },
//         password: { label: "Password", type: "password" },
//         role: { label: "Role", type: "text" }, // 'employer' or 'user'
//       },
//       async authorize(credentials) {
//         await connectToDatabase();

//         let user = null;

//         if (credentials?.role === "employer") {
//           user = await Employer.findOne({ email: credentials.email });
//         } else if (credentials?.role === "user") {
//           user = await User.findOne({ email: credentials.email });
//         }

//         if (!user) return null;

//         const isValid = await bcrypt.compare(
//           credentials!.password,
//           user.password
//         );

//         if (!isValid) return null;

//         return {
//           id: user._id.toString(),
//           firstname: user.firstname,
//           lastname: user.lastname,
//           email: user.email,
//           contact: user.contact,
//           mobile: user.mobile,
//           city: user.city,
//           gender: user.gender,
//           languages: user.languages,
//           type: user.type,
//           areaInterest: user.areaInterest,
//           careerInterest: user.careerInterest,
//           typeOfWork: user.typeOfWork,
//           preferredLocation: user.preferredLocation,
//           collegeDetails: user.collegeDetails,
//           schoolDetails: user.schoolDetails,
//           professionalDetails: user.professionalDetails,
//           role: credentials!.role
//         };

//       },
//     }),
//   ],
//   secret: process.env.NEXTAUTH_SECRET,
//   pages: {
//     signIn: '/login', // Shared login page
//   },
//   callbacks: {
//     async session({ session, token }: { session: any; token: any }) {
//       if (token?.userData) {
//         session.user = { ...session.user, ...token.userData };
//       }
//       return session;
//     },
//     async jwt({ token, user }: { token: any; user: any }) {
      
//       if (user) {
//         token.role = user.role;
//         const dbUser = await User.findById(user.id).lean();
//         type EmployerType = {
//           _id: any;
//           firstname: string;
//           lastname: string;
//           email: string;
//           mobile: string;
//           companyName?: string;
//           website?: string;
//           location?: string;
//           role: string;
//         };
//         const dbEmployer = await Employer.findById(user.id).lean() as EmployerType | null;

//         if (dbUser) {
//           token.userData = {
//             id: dbUser._id.toString(),
//             firstname: dbUser.firstname,
//             lastname: dbUser.lastname,
//             email: dbUser.email,
//             contact: dbUser.contact,
//             city: dbUser.city,
//             gender: dbUser.gender,
//             languages: dbUser.languages,
//             type: dbUser.type,
//             areaInterest: dbUser.areaInterest,
//             careerInterest: dbUser.careerInterest,
//             typeOfWork: dbUser.typeOfWork,
//             preferredLocation: dbUser.preferredLocation,
//             collegeDetails: dbUser.collegeDetails,
//             schoolDetails: dbUser.schoolDetails,
//             professionalDetails: dbUser.professionalDetails,
//             role: dbUser.role
//           };
//         } else if (dbEmployer) {
//           token.userData = {
//             id: dbEmployer._id.toString(),
//             firstname: dbEmployer.firstname,
//             lastname: dbEmployer.lastname,
//             email: dbEmployer.email,
//             mobile: dbEmployer.mobile,
//           };
//         }
//         return token;
//       }
//     }
//   }
// }
// const handler = NextAuth(authOptions);
// export { handler as GET, handler as POST };

import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectToDatabase } from "@/app/lib/db";
import Employer from "@/app/lib/models/Employer.model";
import User from "@/app/lib/models/User.model";
import bcrypt from "bcryptjs";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Unified Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
        role: { label: "Role", type: "text" }, // 'employer' or 'user'
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password || !credentials?.role) {
          return null;
        }

        await connectToDatabase();

        let user = null;

        if (credentials.role === "employer") {
          user = await Employer.findOne({ email: credentials.email });
        } else if (credentials.role === "user") {
          user = await User.findOne({ email: credentials.email });
        }

        if (!user) return null;

        const isValid = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isValid) return null;

        return {
          id: user._id.toString(),
          firstname: user.firstname || user.firstName, // Handle both field names
          lastname: user.lastname || user.lastName,   // Handle both field names
          email: user.email,
          contact: user.contact,
          mobile: user.mobile,
          city: user.city,
          gender: user.gender,
          languages: user.languages,
          type: user.type,
          areaInterest: user.areaInterest,
          careerInterest: user.careerInterest,
          typeOfWork: user.typeOfWork,
          preferredLocation: user.preferredLocation,
          collegeDetails: user.collegeDetails,
          schoolDetails: user.schoolDetails,
          professionalDetails: user.professionalDetails,
          companyName: user.companyName, // For employers
          website: user.website,         // For employers
          location: user.location,       // For employers
          role: credentials.role
        };
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: '/login',
  },
  callbacks: {
    async session({ session, token }: { session: any; token: any }) {
      if (token?.userData) {
        session.user = { ...session.user, ...token.userData };
      }
      return session;
    },
    async jwt({ token, user }: { token: any; user: any }) {
      if (user) {
        token.role = user.role;
        
        // Store user data in token to avoid additional DB queries
        token.userData = {
          id: user.id,
          firstname: user.firstname,
          lastname: user.lastname,
          email: user.email,
          contact: user.contact,
          mobile: user.mobile,
          city: user.city,
          gender: user.gender,
          languages: user.languages,
          type: user.type,
          areaInterest: user.areaInterest,
          careerInterest: user.careerInterest,
          typeOfWork: user.typeOfWork,
          preferredLocation: user.preferredLocation,
          collegeDetails: user.collegeDetails,
          schoolDetails: user.schoolDetails,
          professionalDetails: user.professionalDetails,
          companyName: user.companyName,
          website: user.website,
          location: user.location,
          role: user.role
        };
      }
      return token;
    }
  }
}

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };