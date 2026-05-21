"use client";

import { Search, Filter, ArrowUpDown } from "lucide-react";

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
          <p className="text-gray-500 dark:text-gray-400">
            View and manage customer orders.
          </p>
        </div>
      </div>

      <div className="rounded-xl border bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <div className="p-4 border-b dark:border-gray-800 flex items-center justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search orders (e.g. ORD-123)..."
              className="h-9 w-full rounded-md border border-gray-200 bg-gray-50 pl-9 pr-4 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black dark:border-gray-800 dark:bg-gray-900 dark:focus:border-white dark:focus:ring-white"
            />
          </div>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors border border-gray-200 bg-white hover:bg-gray-100 hover:text-gray-900 dark:border-gray-800 dark:bg-gray-950 dark:hover:bg-gray-800 dark:hover:text-gray-50 h-9 px-4 py-2">
            <Filter className="mr-2 h-4 w-4" /> Filters
          </button>
        </div>
        
        <div className="relative w-full overflow-auto">
          <table className="w-full caption-bottom text-sm">
            <thead className="[&_tr]:border-b border-gray-200 dark:border-gray-800">
              <tr className="border-b transition-colors">
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Order ID</th>
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Customer</th>
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Date</th>
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Status</th>
                <th className="h-10 px-4 text-right align-middle font-medium text-gray-500 dark:text-gray-400">Total</th>
              </tr>
            </thead>
            <tbody className="[&_tr:last-child]:border-0">
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="border-b border-gray-200 dark:border-gray-800 transition-colors hover:bg-gray-100/50 dark:hover:bg-gray-800/50">
                  <td className="p-4 align-middle font-medium">ORD-000{i}</td>
                  <td className="p-4 align-middle">customer{i}@example.com</td>
                  <td className="p-4 align-middle">Oct 24, 2026</td>
                  <td className="p-4 align-middle">
                    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors border-transparent bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300">
                      Processing
                    </span>
                  </td>
                  <td className="p-4 align-middle text-right font-medium">$124.00</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
