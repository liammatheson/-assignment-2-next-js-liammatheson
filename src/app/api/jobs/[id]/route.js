import { GET_JOB_BY_ID, UPDATE_JOB, DELETE_JOB } from "@/constants/queries";
import { executeQuery } from "@/lib/sqlitecloud";

// Read
export async function GET(req, { params }) {
  const { id } = await params;
  const rows = await executeQuery(GET_JOB_BY_ID, id);
  return Response.json(rows);
}

// Update
import { jobSchema } from "@/lib/jobSchema";

export async function PATCH(req, { params }) {
    const { id } = await params;
    const body = await req.json();
    const result = jobSchema.safeParse(body);
    if (!result.success) {
        return Response.json({ errors: result.error.flatten() }, { status: 400 });
    }
    const { company, title, status, appliedAt, jobUrl, notes } = result.data;
    await executeQuery(UPDATE_JOB, company, title, status, appliedAt, jobUrl, notes, id);
    return Response.json({ ok: true }, { status: 200 });
}

// Delete
export async function DELETE(req, { params }) {
  const { id } = await params;
  await executeQuery(DELETE_JOB, id);
  return Response.json({ ok: true });
}