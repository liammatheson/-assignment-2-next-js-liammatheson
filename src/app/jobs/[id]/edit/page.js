'use client'
import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { jobSchema } from "@/lib/jobSchema";
import PageTransition from "@/app/components/PageTransition";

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
                reset(data[0]);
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
        <PageTransition>
            <div className="max-w-lg mx-auto px-4 py-6">
                <form onSubmit={handleSubmit(updateJobAction)} className="grid gap-4" noValidate>
                    <h1 className="text-3xl font-black">Edit Job</h1>
                    <label>Company
                        <input {...register('company')} aria-describedby="company-error" />
                        {errors.company && <p id="company-error" className="text-red-600 text-sm">{errors.company.message}</p>}
                    </label>
                    <label>Title
                        <input {...register('title')} aria-describedby="title-error" />
                        {errors.title && <p id="title-error" className="text-red-600 text-sm">{errors.title.message}</p>}
                    </label>
                    <label>Status
                        <select {...register('status')}>
                            <option value="Applied">Applied</option>
                            <option value="Interview">Interview</option>
                            <option value="Offer">Offer</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                        {errors.status && <p className="text-red-600 text-sm">{errors.status.message}</p>}
                    </label>
                    <label>Applied At
                        <input type="date" {...register('appliedAt')} />
                        {errors.appliedAt && <p className="text-red-600 text-sm">{errors.appliedAt.message}</p>}
                    </label>
                    <label>Job URL
                        <input {...register('jobUrl')} placeholder="example.com" />
                        {errors.jobUrl && <p className="text-red-600 text-sm">{errors.jobUrl.message}</p>}
                    </label>
                    <label>Notes
                        <textarea {...register('notes')} rows="4" />
                        {errors.notes && <p className="text-red-600 text-sm">{errors.notes.message}</p>}
                    </label>
                    <div className="flex gap-3">
                        <button type="submit" disabled={!isValid || isSubmitting} aria-disabled={!isValid || isSubmitting}>
                            {isSubmitting ? 'Updating...' : 'Update Job'}
                        </button>
                        <Link href={`/jobs/${jobId}`}>
                            <button type="button">Cancel</button>
                        </Link>
                    </div>
                </form>
            </div>
        </PageTransition>
    );
};

export default EditJobPage;