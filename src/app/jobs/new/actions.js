'use server' // this tells next.js this is a server action
import { INSERT_JOB } from "@/constants/queries"
import { executeQuery } from "@/lib/sqlitecloud"
import { redirect } from "next/navigation"


const createJobAction = async (formData) => {
    // extract form data
    const company = formData.get('company')
    const title = formData.get('title')
    const status = formData.get('status')
    const appliedAt = formData.get('appliedAt')
    const jobURL = formData.get('jobURL')
    const notes = formData.get('notes')

    // execute db query to insert new job record
    // call helper function
    await executeQuery(INSERT_JOB, company, title, status, appliedAt, jobURL, notes)

    // redirect to the jobs list
    redirect('/jobs')
}
export default createJobAction