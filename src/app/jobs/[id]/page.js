'use client'
import { useState, useEffect, use } from "react";
import Link from "next/link";

const JobDetailPage = ({ params }) => {
    const { id: jobId } = use(params);
    const [jobDetails, setJobDetails] = useState(null);

    useEffect(() => {
        fetch(`/api/jobs/${jobId}`)
            .then(res => res.json())
            .then(jobData => {
    console.log(jobData);
    setJobDetails(jobData[0]);
});
        
    }, [jobId]);

    if (!jobDetails) return <p>Loading...</p>;

    const handleDelete = () => {
        fetch(`/api/jobs/${jobId}`, { method: 'DELETE' })
            .then(() => window.location.href = '/jobs');
    };

    return (
        <article>
            <h1>{jobDetails.title} at {jobDetails.company}</h1>
            <p>Status: {jobDetails.status}</p>
            <p>Applied: {jobDetails.appliedAt}</p>
            <a className="urlBox" href={`https://${jobDetails.jobUrl}`} target="_blank">Job Url: {jobDetails.jobUrl}</a>
            <pre>Notes: {jobDetails.notes}</pre>
            <p>Last Updated: {jobDetails.updatedAt}</p>
            <button>
                <Link href={`/jobs/${jobDetails.id}/edit`}>Edit</Link>
            </button>
            <button onClick={handleDelete}>Delete</button>
        </article>
    );
};

export default JobDetailPage;