'use client'
import Link from "next/link";
import { useEffect, useState, useMemo } from "react";
import PageTransition from "@/app/components/PageTransition";

const PAGE_SIZE = 5; // for pagination

const JobsPage = () => {
    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [sortField, setSortField] = useState('updatedAt');
    const [sortDir, setSortDir] = useState('desc');
    const [page, setPage] = useState(1);
    const [hydrated, setHydrated] = useState(false);

    // load from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('jobFilters');
        if (saved) {
            const { search, statusFilter, sortField, sortDir, page } = JSON.parse(saved);
            setSearch(search ?? '');
            setStatusFilter(statusFilter ?? 'All');
            setSortField(sortField ?? 'updatedAt');
            setSortDir(sortDir ?? 'desc');
            setPage(page ?? 1);
        }
        setHydrated(true);
    }, []);

    // only save after hydration
    useEffect(() => {
        if (!hydrated) return;
        localStorage.setItem('jobFilters', JSON.stringify({ search, statusFilter, sortField, sortDir, page }));
    }, [search, statusFilter, sortField, sortDir, page, hydrated]);

    useEffect(() => {
        fetch('/api/jobs')
            .then(res => res.json())
            .then(data => setJobs(data));
    }, []);

    const filtered = useMemo(() => {
        let result = [...jobs];
        if (search) {
            const q = search.toLowerCase();
            result = result.filter(j =>
                j.company.toLowerCase().includes(q) ||
                j.title.toLowerCase().includes(q)
            );
        }
        if (statusFilter !== 'All') {
            result = result.filter(j => j.status === statusFilter);
        }
        result.sort((a, b) => {
            const valA = a[sortField] ?? '';
            const valB = b[sortField] ?? '';
            return sortDir === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
        });
        return result;
    }, [jobs, search, statusFilter, sortField, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    useEffect(() => { setPage(1); }, [search, statusFilter, sortField, sortDir]);

    const toggleSort = (field) => {
        if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortField(field); setSortDir('asc'); }
    };

    const sortIndicator = (field) => {
        if (sortField !== field) return '↕';
        return sortDir === 'asc' ? '↑' : '↓';
    };

    return (
        <PageTransition>
            <div className="max-w-3xl mx-auto px-4 py-6">
                <h1 className="text-3xl font-black mb-6">Jobs</h1>

                {/* Search + Filter */}
                <div className="flex flex-col sm:flex-row gap-3 mb-4">
                    <input
                        type="text"
                        placeholder="Search company or title..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        aria-label="Search jobs"
                        className="flex-1"
                    />
                    <select
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                        aria-label="Filter by status"
                        className="sm:w-48"
                    >
                        <option value="All">All Statuses</option>
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>

                {/* Active filters indicator */}
                {(search || statusFilter !== 'All') && (
                    <div className="flex items-center gap-3 mb-4" role="status" aria-live="polite">
                        <p>
                            Showing {filtered.length} result{filtered.length !== 1 ? 's' : ''}
                            {search && ` for "${search}"`}
                            {statusFilter !== 'All' && ` • Status: ${statusFilter}`}
                        </p>
                        <button onClick={() => { setSearch(''); setStatusFilter('All'); }} aria-label="Clear filters">
                            Clear
                        </button>
                    </div>
                )}

                {/* Sort buttons */}
                <div className="flex gap-2 mb-4" role="group" aria-label="Sort options">
                    <button onClick={() => toggleSort('updatedAt')} aria-pressed={sortField === 'updatedAt'}>
                        Updated {sortIndicator('updatedAt')}
                    </button>
                    <button onClick={() => toggleSort('company')} aria-pressed={sortField === 'company'}>
                        Company {sortIndicator('company')}
                    </button>
                    <button onClick={() => toggleSort('title')} aria-pressed={sortField === 'title'}>
                        Title {sortIndicator('title')}
                    </button>
                </div>

                {/* Job list */}
                {paginated.length === 0 ? (
                    <p>No jobs found.</p>
                ) : (
                    <ul className="space-y-2 mb-6">
                        {paginated.map(job => (
                            <li key={job.id}>
                                <Link href={`/jobs/${job.id}`} className="block hover:underline">
                                    {job.company} — {job.title} ({job.status})
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}

                {/* Pagination */}
                <div className="flex items-center gap-4" role="navigation" aria-label="Pagination">
                    <button onClick={() => setPage(p => p - 1)} disabled={page === 1} aria-label="Previous page">
                        Previous
                    </button>
                    <span aria-live="polite">Page {page} of {totalPages}</span>
                    <button onClick={() => setPage(p => p + 1)} disabled={page === totalPages} aria-label="Next page">
                        Next
                    </button>
                </div>
            </div>
        </PageTransition>
    );
};

export default JobsPage;