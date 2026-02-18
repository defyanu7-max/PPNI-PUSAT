import MainLayout from "@/Layouts/MainLayout";
import { Head, usePage } from "@inertiajs/react";

export default function Index() {
    const { students } = usePage().props;

    return (
        <MainLayout title="Students">
            <Head title="Students" />

            <div className="rounded-lg bg-white p-6 shadow dark:bg-zinc-800">
                <h3 className="text-lg font-medium">Students</h3>

                <div className="mt-4">
                    <ul className="divide-y divide-zinc-100 dark:divide-zinc-700">
                        {students.data.map((s) => (
                            <li
                                key={s.id}
                                className="flex items-center justify-between py-3"
                            >
                                <div>
                                    <div className="font-medium">{s.name}</div>
                                    <div className="text-sm text-zinc-500">
                                        {s.email} · Class {s.class}
                                    </div>
                                </div>
                                <div>
                                    <a
                                        href={route("students.show", s.id)}
                                        className="text-sm text-emerald-600 hover:underline"
                                    >
                                        View
                                    </a>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-4 flex items-center justify-between">
                        <div className="text-sm text-zinc-500">
                            Page {students.current_page} of {students.last_page}
                        </div>

                        <div className="flex items-center gap-2">
                            {students.prev_page_url && (
                                <a
                                    href={students.prev_page_url}
                                    className="rounded border border-zinc-200 px-3 py-1 text-sm"
                                >
                                    Prev
                                </a>
                            )}
                            {students.next_page_url && (
                                <a
                                    href={students.next_page_url}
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
