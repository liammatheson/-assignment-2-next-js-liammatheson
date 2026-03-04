import { z } from "zod";

export const jobSchema = z.object({
    company: z.string().min(1, "Company is required").max(100, "Max 100 characters"),
    title: z.string().min(1, "Title is required").max(100, "Max 100 characters"),
    status: z.enum(['Applied', 'Interview', 'Offer', 'Rejected'], {
        errorMap: () => ({ message: "Invalid status" })
    }),
    appliedAt: z.string().min(1, "Applied date is required"),
    jobUrl: z.string().min(1, "Job URL is required").max(500, "Max 500 characters"),
    notes: z.string().min(1, "Notes are required").max(1000, "Max 1000 characters"),
});