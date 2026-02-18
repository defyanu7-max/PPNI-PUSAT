import MainLayout from "@/Layouts/MainLayout";
import { Head, usePage } from "@inertiajs/react";

export default function Index() {
    const { teachers } = usePage().props;

    return (
        <MainLayout title="Teachers">
            <Head title="Teachers" />

            <div className="rounded-lg bg-white p-6 shadow dark:bg-zinc-800">
                <h3 className="text-lg font-medium">Teachers</h3>

                <div className="mt-4">
                    <ul className="divide-y divide-zinc-100 dark:divide-zinc-700">
                        {teachers.data.map((t) => (
                            <li
                                key={t.id}
                                className="flex items-center justify-between py-3"
                            >
                                <div>
                                    <div className="font-medium">{t.name}</div>
                                    <div className="text-sm text-zinc-500">
                                        {t.email}
                                    </div>
                                </div>
                                <div>
                                    <a
                                        href={route("teachers.show", t.id)}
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
                            Page {teachers.current_page} of {teachers.last_page}
                        </div>

                        <div className="flex items-center gap-2">
                            {teachers.prev_page_url && (
                                <a
                                    href={teachers.prev_page_url}
                                    className="rounded border border-zinc-200 px-3 py-1 text-sm"
                                >
                                    Prev
                                </a>
                            )}
                            {teachers.next_page_url && (
                                <a
                                    href={teachers.next_page_url}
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
