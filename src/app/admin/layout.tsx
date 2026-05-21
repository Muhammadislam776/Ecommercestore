import { AdminSidebar } from "@/components/admin/sidebar";
import { AdminNavbar } from "@/components/admin/navbar";
import { redirect } from "next/navigation";
// import { auth } from "@/auth"; // Depending on how auth is setup, we'd protect it here

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Add authentication check here later
  // const session = await auth();
  // if (!session || session.user.role !== "ADMIN") redirect("/");

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-900">
      <AdminSidebar />
      <div className="flex flex-col flex-1 w-full overflow-hidden">
        <AdminNavbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
