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
        role: { label: "Role", type: "text" },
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
          firstname: user.firstname || user.firstName,
          lastname: user.lastname || user.lastName,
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
          role: credentials.role,
        };
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/login",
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
          role: user.role,
        };
      }
      return token;
    },
  },
};
