// API route handler for job related operations - jobs endpoints

import { executeQuery } from '../../../lib/sqlitecloud';
import { DELETE_JOB, GET_JOBS, INSERT_JOB, UPDATE_JOB } from '../../../constants/queries';

// Create

export async function POST(req) {
  const { company, title, status='Applied', appliedAt=null, jobUrl=null, notes=null } = await req.json();
  await executeQuery(INSERT_JOB, company, title, status, appliedAt, jobUrl, notes);
  return Response.json({ ok: true }, { status: 201 });
}

// Read

export async function GET() {
  const rows = await executeQuery(GET_JOBS);
  return Response.json(rows);
}

// Update

export async function PATCH() {
  const { company, title, status='Applied', appliedAt=null, jobUrl=null, notes=null, id } = await req.json();
  await executeQuery(UPDATE_JOB, company, title, status, appliedAt, jobUrl, notes);
  return Response.json({ ok: true }, { status: 200 });
}

// Delete

export async function DELETE() {
  const { id } = await req.json();
  await executeQuery(DELETE_JOB, id);
  return Response.json({ ok: true });
}



 
