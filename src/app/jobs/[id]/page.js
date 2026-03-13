'use client'
import { useState, useEffect, use } from "react";
import Link from "next/link";
import PageTransition from "@/app/components/PageTransition";

const JobDetailPage = ({ params }) => {
    const { id: jobId } = use(params);
    const [jobDetails, setJobDetails] = useState(null);

    useEffect(() => {
        fetch(`/api/jobs/${jobId}`)
            .then(res => res.json())
            .then(jobData => setJobDetails(jobData[0]));
    }, [jobId]);

    if (!jobDetails) return <p>Loading...</p>;

    const handleDelete = () => {
        if (!confirm('Are you sure you want to delete this job?')) return;
        fetch(`/api/jobs/${jobId}`, { method: 'DELETE' })
            .then(() => window.location.href = '/jobs');
    };

    return (
        <PageTransition>
            <article className="max-w-2xl mx-auto px-4 py-6 space-y-3">
                <h1 className="text-3xl font-black">{jobDetails.title} at {jobDetails.company}</h1>
                <p>Status: <strong>{jobDetails.status}</strong></p>
                <p>Applied: {jobDetails.appliedAt}</p>
                <p>Job URL: <a className="urlBox underline" href={"https://" + jobDetails.jobUrl} target="_blank" rel="noopener noreferrer">{jobDetails.jobUrl}</a></p>
                <pre className="whitespace-pre-wrap">Notes: {jobDetails.notes}</pre>
                <p>Last Updated: {jobDetails.updatedAt}</p>
                <div className="flex gap-3 pt-4">
                    <Link href={`/jobs/${jobDetails.id}/edit`}>
                        <button aria-label="Edit job">Edit</button>
                    </Link>
                    <button onClick={handleDelete} aria-label="Delete job" className="bg-red-400 hover:bg-red-500">
                        Delete
                    </button>
                </div>
            </article>
        </PageTransition>
    );
};

export default JobDetailPage;