import { connectToDatabase } from "@/app/lib/db";
import Employer from '@/app/lib/models/Employer.model';
import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';

export async function POST(req: NextRequest) {
  await connectToDatabase();
  const { email, password, firstName, lastName, mobile } = await req.json();

  if (!email || !password || !firstName || !lastName || !mobile) {
    return NextResponse.json({ message: 'All fields required' }, { status: 400 });
  }

  const existingEmployer = await Employer.findOne({ email });
  if (existingEmployer) {
    return NextResponse.json({ message: 'Employer already exists' }, { status: 409 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newEmployer = new Employer({
    email,
    password: hashedPassword,
    firstName,
    lastName,
    mobile,
    role: 'employer'
  });

  await newEmployer.save();

  return NextResponse.json({ message: 'Employer registered successfully' }, { status: 201 });
}
