import MainLayout from "@/Layouts/MainLayout";
import { Head, useForm, usePage } from "@inertiajs/react";

export default function Index() {
    const { attendances, filters } = usePage().props;
    const { get } = useForm({});

    return (
        <MainLayout title="Attendance">
            <Head title="Attendance" />

            <div className="rounded-lg bg-white p-6 shadow dark:bg-zinc-800">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium">Attendance Logs</h3>
                    <div className="flex items-center gap-2">
                        <a
                            href="#"
                            className="text-sm text-emerald-600 hover:underline"
                        >
                            Export
                        </a>
                    </div>
                </div>

                <div className="mt-4">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-xs text-zinc-500 uppercase">
                                    <th className="px-3 py-2">Teacher</th>
                                    <th className="px-3 py-2">Date</th>
                                    <th className="px-3 py-2">Time</th>
                                    <th className="px-3 py-2">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-700">
                                {attendances.data.map((a) => (
                                    <tr
                                        key={a.id}
                                        className="hover:bg-zinc-50 dark:hover:bg-zinc-900"
                                    >
                                        <td className="px-3 py-3 font-medium">
                                            {a.teacher.name}
                                        </td>
                                        <td className="px-3 py-3 text-zinc-500 dark:text-zinc-400">
                                            {a.date}
                                        </td>
                                        <td className="px-3 py-3 text-zinc-500 dark:text-zinc-400">
                                            {a.time || "-"}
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
                        <div className="text-sm text-zinc-500">
                            Page {attendances.current_page} of{" "}
                            {attendances.last_page}
                        </div>
                        <div className="flex items-center gap-2">
                            {attendances.prev_page_url && (
                                <a
                                    href={attendances.prev_page_url}
                                    className="rounded border border-zinc-200 px-3 py-1 text-sm"
                                >
                                    Prev
                                </a>
                            )}
                            {attendances.next_page_url && (
                                <a
                                    href={attendances.next_page_url}
                                    className="rounded bg-emerald-600 px-3 py-1 text-sm text-white"
                                >
                                    Next
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
