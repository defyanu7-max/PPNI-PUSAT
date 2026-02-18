import MainLayout from "@/Layouts/MainLayout";
import { Head, usePage } from "@inertiajs/react";

export default function Show() {
    const { teacher } = usePage().props;

    return (
        <MainLayout title={teacher.name}>
            <Head title={teacher.name} />

            <div className="rounded-lg bg-white p-6 shadow dark:bg-zinc-800">
                <h3 className="text-lg font-medium">{teacher.name}</h3>
                <p className="text-sm text-zinc-500">{teacher.email}</p>

                <div className="mt-4">
                    <h4 className="text-sm font-medium">Recent Attendance</h4>
                    <div className="mt-2 text-sm text-zinc-500">
                        This will show teacher-specific attendance records soon.
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
