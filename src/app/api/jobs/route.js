// API route handler for job related operations - jobs endpoints

import { executeQuery } from '../../../lib/sqlitecloud';
import { DELETE_JOB, GET_JOBS, INSERT_JOB, UPDATE_JOB } from '../../../constants/queries';
import { jobSchema } from "@/lib/jobSchema";

// Create

export async function POST(req) {
    const body = await req.json();
    const result = jobSchema.safeParse(body);
    if (!result.success) {
        return Response.json({ errors: result.error.flatten() }, { status: 400 });
    }
    const { company, title, status, appliedAt, jobUrl, notes } = result.data;
    await executeQuery(INSERT_JOB, company, title, status, appliedAt, jobUrl, notes);
    return Response.json({ ok: true }, { status: 201 });
}

// Read

export async function GET() {
  const rows = await executeQuery(GET_JOBS);
  return Response.json(rows);
}




 
