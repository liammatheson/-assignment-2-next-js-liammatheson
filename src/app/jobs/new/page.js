'use client'
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { jobSchema } from "@/lib/jobSchema";
import PageTransition from "@/app/components/PageTransition";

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
        <PageTransition>
            <div className="max-w-lg mx-auto px-4 py-6">
                <form onSubmit={handleSubmit(createJobAction)} className="grid gap-4" noValidate>
                    <h1 className="text-3xl font-black">Add New Job</h1>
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
                    <button type="submit" disabled={!isValid || isSubmitting} aria-disabled={!isValid || isSubmitting}>
                        {isSubmitting ? 'Saving...' : 'Save'}
                    </button>
                </form>
            </div>
        </PageTransition>
    );
};

export default NewJobPage;