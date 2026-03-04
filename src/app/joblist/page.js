'use client'

import { useEffect, useState } from "react"

const JobsList = () => {

    const [ jobs, setJobs ] = useState([])

    useEffect(() => {
        fetch('/api/jobs')
        .then(respone => respone.json())
        .then(jobsData => setJobs (jobsData))
    }, [])

    return (
        <>
            <h1>Jobs List (Client Component)</h1>

            <ul>
                {
                jobs.map( job => (<li key={job.id}>{job.title} - {job.company}</li>))
                }
            </ul>
        </>
    )
}

export default JobsList