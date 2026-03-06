import { executeQuery } from "@/lib/sqlitecloud";
import { GET_STATUS_COUNTS, GET_LAST_7_DAYS_COUNT, GET_TOTAL_COUNT } from "@/constants/queries";
import PageTransition from "@/app/components/PageTransition";

const getMetrics = async () => {
    const statusCounts = await executeQuery(GET_STATUS_COUNTS);
    const last7Days = await executeQuery(GET_LAST_7_DAYS_COUNT);
    const total = await executeQuery(GET_TOTAL_COUNT);
    return { statusCounts, last7Days: last7Days[0].count, total: total[0].count };
};

const COLORS = {
    Applied: '#a99690',
    Interview: '#8a9780',
    Offer: '#6a8f6a',
    Rejected: '#9a6a6a',
};

const DashboardPage = async () => {
    const { statusCounts, last7Days, total } = await getMetrics();
    const maxCount = Math.max(...statusCounts.map(r => r.count), 1);

    return (
        <PageTransition>
            <div className="max-w-3xl mx-auto px-4 py-6 space-y-8">
                <h1 className="text-3xl font-black">Dashboard</h1>

                {/* Summary cards */}
                <section aria-labelledby="summary-heading">
                    <h2 id="summary-heading" className="text-xl font-bold mb-3">Overview</h2>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="rounded-lg p-4 bg-[#afa096] flex-1 text-center">
                            <p className="text-4xl font-black">{total}</p>
                            <p className="text-sm font-bold uppercase">Total Jobs</p>
                        </div>
                        <div className="rounded-lg p-4 bg-[#8a9780] flex-1 text-center">
                            <p className="text-4xl font-black">{last7Days}</p>
                            <p className="text-sm font-bold uppercase">Added Last 7 Days</p>
                        </div>
                    </div>
                </section>

                {/* Bar chart */}
                <section aria-labelledby="chart-heading">
                    <h2 id="chart-heading" className="text-xl font-bold mb-3">Applications by Status</h2>
                    <div role="img" aria-label="Bar chart showing job counts by status">
                        {statusCounts.map(row => (
                            <div key={row.status} className="flex items-center gap-3 mb-3">
                                <span className="w-24 text-right font-bold text-sm">{row.status}</span>
                                <div className="flex-1 bg-[#c4b8b0] rounded h-8 overflow-hidden">
                                    <div
                                        className="h-8 rounded transition-all duration-500"
                                        style={{
                                            width: `${(row.count / maxCount) * 100}%`,
                                            backgroundColor: COLORS[row.status] ?? '#a99690',
                                            minWidth: row.count > 0 ? '2rem' : '0'
                                        }}
                                        aria-label={`${row.status}: ${row.count}`}
                                    />
                                </div>
                                <span className="w-6 font-bold text-sm">{row.count}</span>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default DashboardPage;