'use client'
import Link from "next/link";
import { useEffect, useState } from "react";

const JobsPage = () => {

    const [jobs, setJobs] = useState([])

    useEffect(()=>{
        fetch('/api/jobs')
            .then(respone => respone.json())
            .then(jobsData => {
                setJobs(jobsData)
            })
    },[])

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