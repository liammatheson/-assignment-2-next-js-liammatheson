import { executeQuery } from "@/lib/sqlitecloud"
import { GET_JOBS } from "@/constants/queries"
import Link from "next/link";

const JobsPage = async () => {
    const jobs = await executeQuery(GET_JOBS)
    return (
        <>
        <h1 className="max-w-xs"> Jobs Page</h1>

        {
            jobs.length === 0 ? (<p>no jobs yet</p>

            ) : (
        <ul>
        {
            jobs.map(job =>  (<li key={job.id}>
                 <Link href={`/jobs/${job.id}`}>{ job.company } - { job.title } ({job.status}) </Link>
                 </li>))}
        </ul>
            )
        }


        </>
    )
}

export default JobsPage