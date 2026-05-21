"use client";

import { motion } from "framer-motion";
import { Plus, Search, Filter } from "lucide-react";

export default function AdminProductsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Products</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Manage your store's inventory and product listings.
          </p>
        </div>
        <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-black text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90 h-9 px-4 py-2 shadow">
          <Plus className="mr-2 h-4 w-4" /> Add Product
        </button>
      </div>

      <div className="rounded-xl border bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <div className="p-4 border-b dark:border-gray-800 flex items-center justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search products..."
              className="h-9 w-full rounded-md border border-gray-200 bg-gray-50 pl-9 pr-4 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black dark:border-gray-800 dark:bg-gray-900 dark:focus:border-white dark:focus:ring-white"
            />
          </div>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-gray-200 bg-white hover:bg-gray-100 hover:text-gray-900 dark:border-gray-800 dark:bg-gray-950 dark:hover:bg-gray-800 dark:hover:text-gray-50 h-9 px-4 py-2">
            <Filter className="mr-2 h-4 w-4" /> Filters
          </button>
        </div>
        
        <div className="relative w-full overflow-auto">
          <table className="w-full caption-bottom text-sm">
            <thead className="[&_tr]:border-b border-gray-200 dark:border-gray-800">
              <tr className="border-b transition-colors hover:bg-gray-100/50 dark:hover:bg-gray-800/50 data-[state=selected]:bg-gray-100 dark:data-[state=selected]:bg-gray-800">
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Product</th>
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Status</th>
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Inventory</th>
                <th className="h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400">Category</th>
                <th className="h-10 px-4 text-right align-middle font-medium text-gray-500 dark:text-gray-400">Price</th>
              </tr>
            </thead>
            <tbody className="[&_tr:last-child]:border-0">
              {/* Mock Data */}
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="border-b border-gray-200 dark:border-gray-800 transition-colors hover:bg-gray-100/50 dark:hover:bg-gray-800/50">
                  <td className="p-4 align-middle">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded bg-gray-100 dark:bg-gray-800"></div>
                      <div className="font-medium">Premium Concrete Shirt {i}</div>
                    </div>
                  </td>
                  <td className="p-4 align-middle">
                    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                      Active
                    </span>
                  </td>
                  <td className="p-4 align-middle">{45 + i} in stock</td>
                  <td className="p-4 align-middle">Apparel</td>
                  <td className="p-4 align-middle text-right font-medium">$89.00</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
