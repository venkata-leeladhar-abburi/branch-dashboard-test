import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { MetricCard } from "@/components/MetricCard";
import { SalesTrendChart } from "@/components/SalesTrendChart";
import { RevenueBreakdown } from "@/components/RevenueBreakdown";
import { TransactionsTable } from "@/components/TransactionsTable";

export default async function Home() {
    // Auth removed per user request
    // const session = await getServerSession(authOptions);
    // if (!session) { redirect("/login"); }

    return (
        <div className="p-8">
            {/* Welcome Section */}
            <div className="mb-8">
                <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-6">
                    Dashboard Overview
                </h1>

                {/* Metric Cards */}
                <div className="grid grid-cols-4 gap-6 mb-8">
                    <MetricCard
                        label="TOTAL EVENTS"
                        value="45"
                        change="+5"
                        changeLabel="from last year"
                        trend="up"
                        breakdown={[
                            { label: 'Technical', value: 18, color: '#3B82F6' },
                            { label: 'Fun Games', value: 15, color: '#10B981' },
                            { label: 'Workshops', value: 12, color: '#8B5CF6' }
                        ]}
                    />
                    <MetricCard
                        label="TOTAL REGISTRATIONS"
                        value="2,847"
                        suffix="Participants"
                        change="+12.5%"
                        changeLabel="vs last update"
                        trend="up"
                        breakdown={[
                            { label: 'Confirmed', value: 2245, color: '#10B981' },
                            { label: 'Pending', value: 489, color: '#F59E0B' },
                            { label: 'Waitlisted', value: 113, color: '#6B7280' }
                        ]}
                    />
                    <MetricCard
                        label="ACTIVE PARTICIPANTS"
                        value="2,245"
                        suffix="Active Now"
                        change="+125"
                        changeLabel="new today"
                        trend="up"
                        breakdown={[
                            { label: 'Peak Time', value: '2:00 PM - 4:00 PM', color: '#8B5CF6' }
                        ]}
                    />
                    <MetricCard
                        label="COMPLETION RATE"
                        value="68.9%"
                        change="14"
                        changeLabel="events remaining"
                        trend="up"
                        breakdown={[
                            { label: 'Days Until Fest', value: '12 days', color: '#EF4444' }
                        ]}
                    />
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="col-span-2">
                    <SalesTrendChart />
                </div>
                <div>
                    <RevenueBreakdown />
                </div>
            </div>

            {/* Transactions Table */}
            <TransactionsTable />
        </div>
    );
}
