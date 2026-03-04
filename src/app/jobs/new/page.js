'use client'
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { jobSchema } from "@/lib/jobSchema";

const NewJobPage = () => {
    const router = useRouter();
    const { register, handleSubmit, formState: { errors, isSubmitting, isValid } } = useForm({
        resolver: zodResolver(jobSchema),
        mode: 'onChange',
        defaultValues: { status: 'Applied' }
    });

    const createJobAction = async (data) => {
        const res = await fetch('/api/jobs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (res.ok) router.push('/jobs');
    };

    return (
        <form onSubmit={handleSubmit(createJobAction)}>
            <h1>Add New Job</h1>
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
                {isSubmitting ? 'Saving...' : 'Save'}
            </button>
        </form>
    );
};

export default NewJobPage;