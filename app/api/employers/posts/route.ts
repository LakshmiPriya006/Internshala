import { NextResponse } from "next/server";
import { connectToDatabase } from "@/app/lib/db";
import Job from "@/app/lib/models/Job.model";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  await connectToDatabase();
  const session = await getServerSession(authOptions);

  if (!session || !session.user?.email) {
    return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
  }

  const jobs = await Job.find({ employerEmail: session.user.email }); // Fetch only this employer's jobs

  return NextResponse.json(jobs);
}
