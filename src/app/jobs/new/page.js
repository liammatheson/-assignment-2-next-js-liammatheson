import createJobAction from "./actions"

const NewJobPage = () => {
    return (
        <form action={createJobAction}>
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
            <label>Applied At: <input type="date" name="appliedAt" ></input></label>
            <label>Job URL: <input name="jobURL" type="url" ></input></label>
            <label>Notes <textarea name="notes"></textarea></label>

            <button type="submit">Save</button>
        </form>
    )
}

export default NewJobPage