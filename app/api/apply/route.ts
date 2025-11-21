import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/app/lib/db';
import Application from '@/app/lib/models/Application.model';
import User from '@/app/lib/models/User.model';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/options';

export async function POST(req: NextRequest) {
  await connectToDatabase();
  const session = await getServerSession(authOptions);
  
  if (!session || !session.user?.email) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  try {
    const user = await User.findOne({ email: session.user.email });
    if (!user) {
      return NextResponse.json({ error: 'User account not found' }, { status: 404 });
    }

    const { jobId, coverLetter, experience } = await req.json();
    
    // Input validation and sanitization
    if (!jobId?.trim()) {
      return NextResponse.json({ error: 'Job ID is required' }, { status: 400 });
    }
    
    const sanitizedData = {
      jobId: jobId.trim(),
      coverLetter: coverLetter?.trim()?.substring(0, 1000) || '',
      experience: experience?.trim()?.substring(0, 500) || ''
    };
    
    // Check for duplicate application
    const existingApplication = await Application.findOne({ 
      userId: user._id, 
      jobId: sanitizedData.jobId 
    });
    
    if (existingApplication) {
      return NextResponse.json({ 
        error: 'You have already applied for this position' 
      }, { status: 409 });
    }

    await Application.create({
      userId: user._id,
      jobId: sanitizedData.jobId,
      coverLetter: sanitizedData.coverLetter,
      experience: sanitizedData.experience,
      appliedAt: new Date(),
      status: 'pending'
    });

    return NextResponse.json({ 
      success: true, 
      message: 'Application submitted successfully' 
    });
  } catch (error) {
    console.error('Application error:', error);
    return NextResponse.json({ error: 'Failed to submit application' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  await connectToDatabase();
  const session = await getServerSession(authOptions);

  if (!session || !session.user?.email) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const user = await User.findOne({ email: session.user.email });
  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  const applications = await Application.find({ userId: user._id });

  return NextResponse.json(applications);
}
