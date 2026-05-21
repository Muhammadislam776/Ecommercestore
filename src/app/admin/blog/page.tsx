"use client";

import { Plus, Search, FileEdit } from "lucide-react";

export default function AdminBlogPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Blog & CMS</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Write and publish articles for your store.
          </p>
        </div>
        <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors bg-black text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90 h-9 px-4 py-2 shadow">
          <Plus className="mr-2 h-4 w-4" /> New Article
        </button>
      </div>

      <div className="rounded-xl border bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <div className="p-4 border-b dark:border-gray-800 flex items-center justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search articles..."
              className="h-9 w-full rounded-md border border-gray-200 bg-gray-50 pl-9 pr-4 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black dark:border-gray-800 dark:bg-gray-900 dark:focus:border-white dark:focus:ring-white"
            />
          </div>
        </div>
        
        <div className="relative w-full overflow-auto">
          <table className="w-full caption-bottom text-sm">
            <thead className="[&_tr]:border-b border-gray-200 dark:border-gray-800">
              <tr className="border-b transition-colors">
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Title</th>
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Status</th>
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Date</th>
                <th className="h-10 px-4 text-right align-middle font-medium text-gray-500 dark:text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody className="[&_tr:last-child]:border-0">
              {[
                { title: "Top 10 Fall Fashion Trends", status: "Published", date: "Oct 12, 2026" },
                { title: "How to Style Your New Sneakers", status: "Draft", date: "Oct 20, 2026" },
              ].map((post) => (
                <tr key={post.title} className="border-b border-gray-200 dark:border-gray-800 transition-colors hover:bg-gray-100/50 dark:hover:bg-gray-800/50">
                  <td className="p-4 align-middle font-medium">{post.title}</td>
                  <td className="p-4 align-middle">
                    <span className={\`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold border-transparent \${post.status === "Published" ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" : "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300"}\`}>
                      {post.status}
                    </span>
                  </td>
                  <td className="p-4 align-middle text-gray-500">{post.date}</td>
                  <td className="p-4 align-middle text-right">
                    <button className="text-gray-500 hover:text-black dark:hover:text-white transition-colors">
                      <FileEdit className="h-4 w-4 ml-auto" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
