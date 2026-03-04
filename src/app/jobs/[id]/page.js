import { GET_JOB_BY_ID, GET_JOBS } from "@/constants/queries"
import { executeQuery } from "@/lib/sqlitecloud"
import updateJobAction from "./edit/actions"
import Link from "next/link"
import deleteAction from "./actions"

const JobDetailPage = async ({params}) => {
    // await params in case its a promise
    const resolvedParams = await params
    // extract the job id  from the route param [jobId]
    const jobId = resolvedParams.id

    const jobData = await executeQuery(GET_JOB_BY_ID, jobId)
    const jobDetails = jobData[0]

    console.log(jobDetails)

    return (
        <article>
        <h1>{ jobDetails.title} at { jobDetails.company}</h1>
        <p>Status: {jobDetails.status}</p>
        <p>Applied: {jobDetails.appliedAt}</p>
        <a className="urlBox" href={jobDetails.jobUrl} target="_blank">Job URL</a>
        <pre>Notes: {jobDetails.notes}</pre>
        <p>Last Updated: {jobDetails.updatedAt}</p>
        <button>
        <Link href={`/jobs/${jobDetails.id}/edit`}>Edit</Link>    
        </button>
        

        <form action={ deleteAction }>
            <input type='hidden' name='id' value={jobDetails.id}/>
            <button type="submit">Delete</button>
        </form>

        </article>
    )
}

export default JobDetailPage