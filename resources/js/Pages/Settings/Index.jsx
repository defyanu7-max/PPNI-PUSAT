import MainLayout from "@/Layouts/MainLayout";
import { Head } from "@inertiajs/react";

export default function Index() {
    return (
        <MainLayout title="Settings">
            <Head title="Settings" />

            <div className="rounded-lg bg-white p-6 shadow dark:bg-zinc-800">
                <h3 className="text-lg font-medium">System Settings</h3>
                <div className="mt-4 text-sm text-zinc-500">
                    This page is a placeholder for system settings (themes,
                    session, integrations).
                </div>
            </div>
        </MainLayout>
    );
}
