"use client";

import { Save } from "lucide-react";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Manage your store settings and configurations.
        </p>
      </div>

      <div className="rounded-xl border bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950 p-6 space-y-8">
        
        <div className="space-y-4">
          <h3 className="text-lg font-medium">General Information</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Store Name</label>
              <input type="text" defaultValue="My eCommerce Store" className="h-9 w-full rounded-md border border-gray-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black dark:border-gray-800 dark:focus-visible:ring-white" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Contact Email</label>
              <input type="email" defaultValue="admin@example.com" className="h-9 w-full rounded-md border border-gray-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black dark:border-gray-800 dark:focus-visible:ring-white" />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-medium">Currency & Region</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Default Currency</label>
              <select className="h-9 w-full rounded-md border border-gray-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black dark:border-gray-800 dark:focus-visible:ring-white">
                <option>USD ($)</option>
                <option>EUR (€)</option>
                <option>GBP (£)</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Timezone</label>
              <select className="h-9 w-full rounded-md border border-gray-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black dark:border-gray-800 dark:focus-visible:ring-white">
                <option>UTC (Coordinated Universal Time)</option>
                <option>EST (Eastern Standard Time)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors bg-black text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90 h-9 px-4 py-2 shadow">
            <Save className="mr-2 h-4 w-4" /> Save Changes
          </button>
        </div>

      </div>
    </div>
  );
}
