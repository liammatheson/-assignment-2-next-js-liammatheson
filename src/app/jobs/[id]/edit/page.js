'use client'
import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { jobSchema } from "@/lib/jobSchema";

const EditJobPage = ({ params }) => {
    const { id: jobId } = use(params);
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const { register, handleSubmit, reset, formState: { errors, isSubmitting, isValid } } = useForm({
        resolver: zodResolver(jobSchema),
        mode: 'onChange',
    });

    useEffect(() => {
        fetch(`/api/jobs/${jobId}`)
            .then(res => res.json())
            .then(data => {
                reset(data[0]); // populate form with existing job data
                setLoading(false);
            });
    }, [jobId]);

    if (loading) return <p>Loading...</p>;

    const updateJobAction = async (data) => {
        const res = await fetch(`/api/jobs/${jobId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (res.ok) router.push(`/jobs/${jobId}`);
    };

    return (
        <form onSubmit={handleSubmit(updateJobAction)} style={{ display: 'grid', gap: 8, maxWidth: 480 }}>
            <h1>Edit Job</h1>
            <label>Company
                <input {...register('company')} />
                {errors.company && <p style={{color:'red'}}>{errors.company.message}</p>}
            </label>
            <label>Title
                <input {...register('title')} />
                {errors.title && <p style={{color:'red'}}>{errors.title.message}</p>}
            </label>
            <label>Status
                <select {...register('status')}>
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                </select>
                {errors.status && <p style={{color:'red'}}>{errors.status.message}</p>}
            </label>
            <label>Applied At
                <input type="date" {...register('appliedAt')} />
                {errors.appliedAt && <p style={{color:'red'}}>{errors.appliedAt.message}</p>}
            </label>
            <label>Job URL
                <input {...register('jobUrl')} placeholder="https://example.com" />
                {errors.jobUrl && <p style={{color:'red'}}>{errors.jobUrl.message}</p>}
            </label>
            <label>Notes
                <textarea {...register('notes')} rows="4" />
                {errors.notes && <p style={{color:'red'}}>{errors.notes.message}</p>}
            </label>
            <button type="submit" disabled={!isValid || isSubmitting}>
                {isSubmitting ? 'Updating...' : 'Update Job'}
            </button>
            <Link href={`/jobs/${jobId}`}>Cancel</Link>
        </form>
    );
};

export default EditJobPage;