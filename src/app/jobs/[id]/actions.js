'use server'

import { DELETE_JOB } from "@/constants/queries"
import { executeQuery } from "@/lib/sqlitecloud"
import { redirect } from "next/navigation"

const deleteAction = async (formData) => {

    const id = formData.get('id')
    await executeQuery(DELETE_JOB, id)
    redirect('/jobs')
}

export default deleteAction