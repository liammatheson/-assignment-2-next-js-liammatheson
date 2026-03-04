// server action for updating job application data
'use server'

import { executeQuery } from "@/lib/sqlitecloud"
import { UPDATE_JOB } from "@/constants/queries"
import { redirect } from "next/navigation"

const updateJobAction = async (formData) => {
        // extract form data
        const id = formData.get('id')
        const company = formData.get('company')
        const title = formData.get('title')
        const status = formData.get('status')
        const appliedAt = formData.get('appliedAt')
        const jobURL = formData.get('jobURL')
        const notes = formData.get('notes')
    
        // execute db query to insert new job record
        // call helper function
        await executeQuery(UPDATE_JOB, company, title, status, appliedAt, jobURL, notes, id)
    
        // redirect to the jobs details page
        redirect(`/jobs/${ id }`)
}

export default updateJobAction