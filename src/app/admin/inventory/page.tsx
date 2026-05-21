"use client";

import { Search, Filter, AlertTriangle } from "lucide-react";

export default function AdminInventoryPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventory</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Monitor and adjust your stock levels quickly.
          </p>
        </div>
      </div>

      <div className="rounded-xl border bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <div className="p-4 border-b dark:border-gray-800 flex items-center justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search by SKU or name..."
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
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Product / SKU</th>
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Status</th>
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Available Stock</th>
                <th className="h-10 px-4 text-right align-middle font-medium text-gray-500 dark:text-gray-400">Quick Edit</th>
              </tr>
            </thead>
            <tbody className="[&_tr:last-child]:border-0">
              {[
                { name: "Premium Cotton T-Shirt", sku: "TSH-001", stock: 145, status: "In Stock" },
                { name: "Leather Messenger Bag", sku: "BAG-023", stock: 2, status: "Low Stock" },
                { name: "Wireless Earbuds", sku: "ELC-005", stock: 0, status: "Out of Stock" },
              ].map((item) => (
                <tr key={item.sku} className="border-b border-gray-200 dark:border-gray-800 transition-colors hover:bg-gray-100/50 dark:hover:bg-gray-800/50">
                  <td className="p-4 align-middle">
                    <div className="font-medium">{item.name}</div>
                    <div className="text-xs text-gray-500 font-mono mt-0.5">{item.sku}</div>
                  </td>
                  <td className="p-4 align-middle">
                    {item.status === "Low Stock" || item.status === "Out of Stock" ? (
                      <span className={\`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold border-transparent \${item.status === "Out of Stock" ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300" : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"}\`}>
                        <AlertTriangle className="mr-1 h-3 w-3" />
                        {item.status}
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold border-transparent bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                        {item.status}
                      </span>
                    )}
                  </td>
                  <td className="p-4 align-middle font-medium text-base">{item.stock}</td>
                  <td className="p-4 align-middle text-right">
                    <div className="flex justify-end items-center gap-2">
                      <input type="number" defaultValue={item.stock} className="h-8 w-20 rounded border border-gray-200 bg-transparent px-2 text-sm outline-none focus:border-black dark:border-gray-700 dark:focus:border-white" />
                      <button className="h-8 rounded bg-gray-100 px-3 text-xs font-medium hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700">Save</button>
                    </div>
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
