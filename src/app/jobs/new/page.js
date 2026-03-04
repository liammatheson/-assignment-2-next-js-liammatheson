'use client'
import { useRouter } from "next/navigation";

const NewJobPage = () => {
    const router = useRouter();

    const createJobAction = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        fetch('/api/jobs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                company: formData.get('company'),
                title: formData.get('title'),
                status: formData.get('status'),
                appliedAt: formData.get('appliedAt'),
                jobUrl: formData.get('jobUrl'),
                notes: formData.get('notes'),
            })
        }).then(() => router.push('/jobs'));
    };

    return (
        <form onSubmit={createJobAction}>
            <h1>Add New Job</h1>
            <label>Company <input name="company" required /></label>
            <label>Title <input name="title" required /></label>
            <label>Status
                <select name="status" defaultValue="Applied">
                    <option>Applied</option>
                    <option>Interview</option>
                    <option>Offer</option>
                    <option>Rejected</option>
                </select>
            </label>
            <label>Applied At <input type="date" name="appliedAt" /></label>
            <label>Job URL <input name="jobUrl" type="text" /></label>
            <label>Notes <textarea name="notes"></textarea></label>
            <button type="submit">Save</button>
        </form>
    );
};

export default NewJobPage;