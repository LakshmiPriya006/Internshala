import { NextResponse } from "next/server";
import { connectToDatabase } from "@/app/lib/db";
import Job from "@/app/lib/models/Job.model";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/options";

export async function GET(request: Request) {
  await connectToDatabase();
  
  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '20')));
    const location = searchParams.get('location');
    const jobType = searchParams.get('jobType');
    const search = searchParams.get('search');
    
    // Build query
    const query: any = {};
    if (location && location !== 'all') {
      query.location = new RegExp(location, 'i');
    }
    if (jobType && ['Job', 'Internship'].includes(jobType)) {
      query.jobType = jobType;
    }
    if (search) {
      query.$or = [
        { role: new RegExp(search, 'i') },
        { company: new RegExp(search, 'i') },
        { skills: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    
    const skip = (page - 1) * limit;
    
    // Get total count for pagination
    const totalJobs = await Job.countDocuments(query);
    const totalPages = Math.ceil(totalJobs / limit);
    
    // Get jobs with pagination
    const jobs = await Job.find(query)
      .sort({ postedDate: -1 }) // Most recent first
      .skip(skip)
      .limit(limit)
      .lean();
    
    return NextResponse.json({
      jobs,
      pagination: {
        page,
        limit,
        totalJobs,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return NextResponse.json({ error: 'Failed to fetch jobs' }, { status: 500 });
  }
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
    
    // Input validation and sanitization
    const sanitizedData = {
      role: body.role?.trim()?.substring(0, 100),
      company: body.company?.trim()?.substring(0, 100),
      location: body.location?.trim()?.substring(0, 100),
      salary: {
        stipend: body.salary?.stipend ? Math.max(0, parseInt(body.salary.stipend)) : undefined,
        min: body.salary?.min ? Math.max(0, parseInt(body.salary.min)) : undefined,
        max: body.salary?.max ? Math.max(0, parseInt(body.salary.max)) : undefined,
        currency: body.salary?.currency?.trim()?.substring(0, 10) || "INR",
        type: body.salary?.type?.trim()?.substring(0, 20)
      },
      duration: body.duration?.trim()?.substring(0, 50),
      experience: body.experience?.trim()?.substring(0, 50),
      startDate: body.startDate?.trim(),
      applyBy: body.applyBy?.trim(),
      skills: Array.isArray(body.skills) ? body.skills.map((skill: string) => skill.trim().substring(0, 50)).filter(Boolean) : [],
      jobType: ["Job", "Internship"].includes(body.jobType) ? body.jobType : "Job",
      postedDate: new Date().toISOString().split('T')[0],
      employerEmail: session.user.email
    };
    
    // Required field validation
    const requiredFields = ['role', 'company', 'location', 'startDate', 'applyBy'];
    const missingFields = requiredFields.filter(field => !sanitizedData[field as keyof typeof sanitizedData]);
    
    if (missingFields.length > 0) {
      return NextResponse.json({ 
        message: `Missing required fields: ${missingFields.join(', ')}` 
      }, { status: 400 });
    }
    
    if (sanitizedData.skills.length === 0) {
      return NextResponse.json({ 
        message: "At least one skill is required" 
      }, { status: 400 });
    }
    
    // Salary validation
    if (sanitizedData.jobType === "Job" && sanitizedData.salary.min && sanitizedData.salary.max) {
      if (sanitizedData.salary.min >= sanitizedData.salary.max) {
        return NextResponse.json({ 
          message: "Maximum salary must be greater than minimum salary" 
        }, { status: 400 });
      }
    }

    const newJob = new Job(sanitizedData);
    await newJob.save();

    return NextResponse.json({ message: "Job created successfully", jobId: newJob._id }, { status: 201 });
  } catch (error) {
    console.error("Error posting job:", error);
    return NextResponse.json({ message: "Failed to create job" }, { status: 500 });
  }
}