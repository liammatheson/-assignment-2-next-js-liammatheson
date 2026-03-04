'use client'
import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
 
const EditJobPage = ({ params }) => {
    const { id: jobId } = use(params);
    const router = useRouter();
    const [job, setJob] = useState(null);

    useEffect(() => {
        fetch(`/api/jobs/${jobId}`)
            .then(res => res.json())
            .then(data => setJob(data[0]));
    }, [jobId]);

    if (!job) return <p>Loading...</p>;

    const updateJobAction = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        fetch(`/api/jobs/${jobId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                company: formData.get('company'),
                title: formData.get('title'),
                status: formData.get('status'),
                appliedAt: formData.get('appliedAt'),
                jobUrl: formData.get('jobUrl'),
                notes: formData.get('notes'),
            })
        }).then(() => router.push(`/jobs/${jobId}`));
    };
 
    return (
        <form onSubmit={ updateJobAction } style ={{display:'grid', gap:8, maxWidth:480}}>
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
            <label>Job URL <input type="text" name="jobUrl" defaultValue={job.jobUrl}/></label>
            <label>Notes <textarea name="notes" rows="4" defaultValue={job.notes}/></label>
            <button type="submit">Update Job</button>
            <Link href={`/jobs/${job.id}`}> Cancel</Link>
        </form>
    )
}
 
export default EditJobPage