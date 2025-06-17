import { NextResponse } from "next/server";
import { connectToDatabase } from "@/app/lib/db";
import Job from "@/app/lib/models/Job.model";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  await connectToDatabase();
  const jobs = await Job.find({});
  return NextResponse.json(jobs);
}

// export async function POST(request: Request) {
//   await connectToDatabase();
  
//   try {
//     const body = await request.json();
//     const newJob = new Job(body);
//     await newJob.save();

//     return NextResponse.json({ message: "Job created successfully" }, { status: 201 });
//   } catch (error) {
//     console.error("Error posting job:", error);
//     return NextResponse.json({ message: "Failed to create job" }, { status: 500 });
//   }
// }

export async function POST(request: Request) {
  await connectToDatabase();
  const session = await getServerSession(authOptions);

  if (!session || !session.user?.email) {
    return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const newJob = new Job({
      ...body,
      employerEmail: session.user.email // Attach the employer identity here
    });

    await newJob.save();

    return NextResponse.json({ message: "Job created successfully" }, { status: 201 });
  } catch (error) {
    console.error("Error posting job:", error);
    return NextResponse.json({ message: "Failed to create job" }, { status: 500 });
  }
}