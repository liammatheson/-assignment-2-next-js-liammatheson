'use client'
import Link from "next/link";
import { useEffect, useState, useMemo } from "react";

const PAGE_SIZE = 5;

const JobsPage = () => {
    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [sortField, setSortField] = useState('updatedAt');
    const [sortDir, setSortDir] = useState('desc');
    const [page, setPage] = useState(1);

    useEffect(() => {
        fetch('/api/jobs')
            .then(res => res.json())
            .then(data => setJobs(data));
    }, []);

    const filtered = useMemo(() => {
        let result = [...jobs];

        // search
        if (search) {
            const q = search.toLowerCase();
            result = result.filter(j =>
                j.company.toLowerCase().includes(q) ||
                j.title.toLowerCase().includes(q)
            );
        }

        // filter by status
        if (statusFilter !== 'All') {
            result = result.filter(j => j.status === statusFilter);
        }

        // sort
        result.sort((a, b) => {
            const valA = a[sortField] ?? '';
            const valB = b[sortField] ?? '';
            return sortDir === 'asc'
                ? valA.localeCompare(valB)
                : valB.localeCompare(valA);
        });

        return result;
    }, [jobs, search, statusFilter, sortField, sortDir]);

    // pagination
    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    // reset to page 1 when filters change
    useEffect(() => { setPage(1); }, [search, statusFilter, sortField, sortDir]);

    const toggleSort = (field) => {
        if (sortField === field) {
            setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDir('asc');
        }
    };

    const sortIndicator = (field) => {
        if (sortField !== field) return '↕';
        return sortDir === 'asc' ? '↑' : '↓';
    };

    return (
        <>
            <h1>Jobs Page</h1>

            {/* Search */}
            <input
                type="text"
                placeholder="Search company or title..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            {/* Status Filter */}
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                <option value="All">All Statuses</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
            </select>

            {/* Active filters indicator */}
            {(search || statusFilter !== 'All') && (
                <p style={{color: 'blue'}}>
                    Showing {filtered.length} result{filtered.length !== 1 ? 's' : ''}
                    {search && ` for "${search}"`}
                    {statusFilter !== 'All' && ` • Status: ${statusFilter}`}
                    {' '}<button onClick={() => { setSearch(''); setStatusFilter('All'); }}>Clear</button>
                </p>
            )}

            {/* Sort buttons */}
            <div>
                Sort by:
                <button onClick={() => toggleSort('updatedAt')}>Updated {sortIndicator('updatedAt')}</button>
                <button onClick={() => toggleSort('company')}>Company {sortIndicator('company')}</button>
                <button onClick={() => toggleSort('title')}>Title {sortIndicator('title')}</button>
            </div>

            {/* Job list */}
            {paginated.length === 0 ? (
                <p>No jobs found.</p>
            ) : (
                <ul>
                    {paginated.map(job => (
                        <li key={job.id}>
                            <Link href={`/jobs/${job.id}`}>
                                {job.company} - {job.title} ({job.status})
                            </Link>
                        </li>
                    ))}
                </ul>
            )}

            {/* Pagination */}
            <div>
                <button onClick={() => setPage(p => p - 1)} disabled={page === 1}>Previous</button>
                <span> Page {page} of {totalPages} </span>
                <button onClick={() => setPage(p => p + 1)} disabled={page === totalPages}>Next</button>
            </div>
        </>
    );
};

export default JobsPage;