"use client";

import { Plus, Search, Filter } from "lucide-react";

export default function AdminCouponsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Coupons</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Create and manage discount codes for your customers.
          </p>
        </div>
        <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors bg-black text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90 h-9 px-4 py-2 shadow">
          <Plus className="mr-2 h-4 w-4" /> Create Coupon
        </button>
      </div>

      <div className="rounded-xl border bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <div className="p-4 border-b dark:border-gray-800 flex items-center justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search coupons..."
              className="h-9 w-full rounded-md border border-gray-200 bg-gray-50 pl-9 pr-4 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black dark:border-gray-800 dark:bg-gray-900 dark:focus:border-white dark:focus:ring-white"
            />
          </div>
        </div>
        
        <div className="relative w-full overflow-auto">
          <table className="w-full caption-bottom text-sm">
            <thead className="[&_tr]:border-b border-gray-200 dark:border-gray-800">
              <tr className="border-b transition-colors">
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Code</th>
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Status</th>
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Discount</th>
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Usage Limit</th>
              </tr>
            </thead>
            <tbody className="[&_tr:last-child]:border-0">
              {[
                { code: "SUMMER24", status: "Active", discount: "20% OFF", usage: "145 / ∞" },
                { code: "WELCOME10", status: "Active", discount: "10% OFF", usage: "34 / 100" },
                { code: "FLASH50", status: "Expired", discount: "$50 OFF", usage: "50 / 50" },
              ].map((coupon) => (
                <tr key={coupon.code} className="border-b border-gray-200 dark:border-gray-800 transition-colors hover:bg-gray-100/50 dark:hover:bg-gray-800/50">
                  <td className="p-4 align-middle font-mono font-medium">{coupon.code}</td>
                  <td className="p-4 align-middle">
                    <span className={\`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold border-transparent \${coupon.status === "Active" ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400"}\`}>
                      {coupon.status}
                    </span>
                  </td>
                  <td className="p-4 align-middle font-medium text-green-600 dark:text-green-400">{coupon.discount}</td>
                  <td className="p-4 align-middle">{coupon.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
