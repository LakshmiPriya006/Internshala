import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/app/lib/db';
import Job from '@/app/lib/models/Job.model';

export async function GET(req: NextRequest, { params }: { params: { jobId: string } }) {
  await connectToDatabase();
  const job = await Job.findById(params.jobId);
  if (!job) return NextResponse.json({ error: 'Job not found' }, { status: 404 });
  return NextResponse.json(job);
}
