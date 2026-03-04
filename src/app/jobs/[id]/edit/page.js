import Link from "next/link"
import updateJobAction from "./actions"
import { executeQuery } from "@/lib/sqlitecloud"
import { GET_JOB_BY_ID } from "@/constants/queries"
 
const EditJobPage = async ({params}) => {
        const resolvedParams = await params
        const jobId = resolvedParams.id
   
        const jobData = await executeQuery(GET_JOB_BY_ID, jobId)
        const job = jobData[0]
 
 
    return (
        <form action={ updateJobAction } style ={{display:'grid', gap:8, maxWidth:480}}>
            <h1>Edit Job</h1>
       
 
            <input type="hidden" name="id" value={job.id}/>
            <label>Company <input name="company" defaultValue={job.company} required/></label>
            <label>Title <input name="title" defaultValue={job.title} required/></label>
            <label>
                <select name="status" defaultValue={job.status}>
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interviewed</option>
                    <option value="Offer">Offered</option>
                    <option value="Rejected">Rejected</option>
                </select>
            </label>
            <label>Applied At <input type="date"  name="appliedAt" defaultValue={job.appliedAt}/></label>
            <label>Job URL <input type="URL" name="jobURL" defaultValue={job.jobURL}/></label>
            <label>Notes <textarea name="notes" rows="4" defaultValue={job.notes}/></label>
            <button type="submit">Update Job</button>
            <Link href={`/jobs/${job.id}`}> Cancel</Link>
        </form>
    )
}
 
export default EditJobPage