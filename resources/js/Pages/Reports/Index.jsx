import MainLayout from "@/Layouts/MainLayout";
import { Head, usePage } from "@inertiajs/react";

export default function Index() {
    const { date, teacher, student } = usePage().props;

    return (
        <MainLayout title="Reports">
            <Head title="Reports" />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-lg bg-white p-6 shadow dark:bg-zinc-800">
                    <h3 className="text-lg font-medium">
                        Teacher Summary — {date}
                    </h3>
                    <div className="mt-4 grid grid-cols-3 gap-3">
                        <div className="rounded-md bg-emerald-50 p-3 text-center text-emerald-800">
                            Present
                            <br />
                            <span className="text-2xl font-semibold">
                                {teacher.present}
                            </span>
                        </div>
                        <div className="rounded-md bg-amber-50 p-3 text-center text-amber-800">
                            Late
                            <br />
                            <span className="text-2xl font-semibold">
                                {teacher.late}
                            </span>
                        </div>
                        <div className="rounded-md bg-zinc-100 p-3 text-center text-zinc-700">
                            Absent
                            <br />
                            <span className="text-2xl font-semibold">
                                {teacher.absent}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="rounded-lg bg-white p-6 shadow dark:bg-zinc-800">
                    <h3 className="text-lg font-medium">
                        Student Summary — {date}
                    </h3>
                    <div className="mt-4 grid grid-cols-3 gap-3">
                        <div className="rounded-md bg-emerald-50 p-3 text-center text-emerald-800">
                            Present
                            <br />
                            <span className="text-2xl font-semibold">
                                {student.present}
                            </span>
                        </div>
                        <div className="rounded-md bg-amber-50 p-3 text-center text-amber-800">
                            Late
                            <br />
                            <span className="text-2xl font-semibold">
                                {student.late}
                            </span>
                        </div>
                        <div className="rounded-md bg-zinc-100 p-3 text-center text-zinc-700">
                            Absent
                            <br />
                            <span className="text-2xl font-semibold">
                                {student.absent}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-6 rounded-lg bg-white p-6 shadow dark:bg-zinc-800">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium">Detailed Rekap</h3>
                    <div className="text-sm text-zinc-500">
                        Export & filter options coming soon
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
