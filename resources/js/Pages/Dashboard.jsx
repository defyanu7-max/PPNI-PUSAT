import MainLayout from "@/Layouts/MainLayout";
import { Head } from "@inertiajs/react";

const sampleData = {
    total_teachers: 42,
    total_present_today: 37,
    late_arrivals: 3,
    percent_present: 88,
    recent_activities: [
        { id: 1, name: "Alice Johnson", time: "08:01", status: "Present" },
        { id: 2, name: "Budi Santoso", time: "08:17", status: "Late" },
        {
            id: 3,
            name: "Citra Dewi",
            time: "Absent",
            time: "-",
            status: "Absent",
        },
        { id: 4, name: "Dewi Lestari", time: "07:59", status: "Present" },
    ],
};

export default function Dashboard(props) {
    const data = props.data || sampleData;

    return (
        <MainLayout title="Dashboard">
            <Head title="Dashboard" />

            <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-lg bg-white p-4 shadow dark:bg-zinc-800">
                    <div className="text-sm text-zinc-500 dark:text-zinc-400">
                        Total Teachers
                    </div>
                    <div className="mt-2 flex items-baseline justify-between">
                        <div className="text-2xl font-semibold">
                            {data.total_teachers}
                        </div>
                        <div className="text-xs rounded-md bg-emerald-50 text-emerald-700 px-2 py-1 font-medium dark:bg-emerald-900/30 dark:text-emerald-300">
                            Teachers
                        </div>
                    </div>
                </div>

                <div className="rounded-lg bg-white p-4 shadow dark:bg-zinc-800">
                    <div className="text-sm text-zinc-500 dark:text-zinc-400">
                        Total Students
                    </div>
                    <div className="mt-2 flex items-baseline justify-between">
                        <div className="text-2xl font-semibold">
                            {data.total_students}
                        </div>
                        <div className="text-xs rounded-md bg-emerald-50 text-emerald-700 px-2 py-1 font-medium dark:bg-emerald-900/30 dark:text-emerald-300">
                            Students
                        </div>
                    </div>
                </div>

                <div className="rounded-lg bg-white p-4 shadow dark:bg-zinc-800">
                    <div className="text-sm text-zinc-500 dark:text-zinc-400">
                        Present Today
                    </div>
                    <div className="mt-2 flex items-baseline justify-between">
                        <div className="text-2xl font-semibold">
                            {data.total_present_today}
                        </div>
                        <div className="text-xs rounded-md bg-emerald-50 text-emerald-700 px-2 py-1 font-medium dark:bg-emerald-900/30 dark:text-emerald-300">
                            {data.percent_present}%
                        </div>
                    </div>
                </div>

                <div className="rounded-lg bg-white p-4 shadow dark:bg-zinc-800">
                    <div className="text-sm text-zinc-500 dark:text-zinc-400">
                        Late Arrivals
                    </div>
                    <div className="mt-2 flex items-baseline justify-between">
                        <div className="text-2xl font-semibold">
                            {data.late_arrivals}
                        </div>
                        <div className="text-xs rounded-md bg-zinc-100 text-zinc-700 px-2 py-1 font-medium dark:bg-zinc-800 dark:text-zinc-300">
                            Today
                        </div>
                    </div>
                </div>

                <div className="rounded-lg bg-white p-4 shadow dark:bg-zinc-800">
                    <div className="text-sm text-zinc-500 dark:text-zinc-400">
                        Attendance Rate
                    </div>
                    <div className="mt-2 flex items-baseline justify-between">
                        <div className="text-2xl font-semibold">
                            {data.percent_present}%
                        </div>
                        <div className="text-xs rounded-md bg-emerald-50 text-emerald-700 px-2 py-1 font-medium dark:bg-emerald-900/30 dark:text-emerald-300">
                            Target: 95%
                        </div>
                    </div>
                </div>
            </section>

            <section className="mt-8">
                <div className="overflow-hidden rounded-lg bg-white shadow dark:bg-zinc-800">
                    <div className="border-b border-zinc-100 px-6 py-4 dark:border-zinc-700">
                        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
                            Recent Attendance Activities
                        </h3>
                    </div>

                    <div className="p-4">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-xs text-zinc-500 uppercase">
                                        <th className="px-3 py-2">Name</th>
                                        <th className="px-3 py-2">Type</th>
                                        <th className="px-3 py-2">Time</th>
                                        <th className="px-3 py-2">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-700">
                                    {data.recent_activities.map((a) => (
                                        <tr
                                            key={a.id}
                                            className="hover:bg-zinc-50 dark:hover:bg-zinc-900"
                                        >
                                            <td className="px-3 py-3 font-medium">
                                                {a.name}
                                            </td>
                                            <td className="px-3 py-3 text-sm text-zinc-500 dark:text-zinc-400">
                                                {a.type}
                                            </td>
                                            <td className="px-3 py-3 text-zinc-500 dark:text-zinc-400">
                                                {a.time}
                                            </td>
                                            <td className="px-3 py-3">
                                                <span
                                                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${a.status === "Present" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300" : a.status === "Late" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"}`}
                                                >
                                                    {a.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                            <div className="text-sm text-zinc-500 dark:text-zinc-400">
                                Showing 1 to {data.recent_activities.length} of{" "}
                                {data.recent_activities.length} entries
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="rounded border border-zinc-200 px-3 py-1 text-sm text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700">
                                    Prev
                                </button>
                                <button className="rounded bg-emerald-600 px-3 py-1 text-sm text-white hover:bg-emerald-700">
                                    Next
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
