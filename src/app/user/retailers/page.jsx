"use client";

import MainLayout from "@/components/layout/MainLayout";

export default function RetailersPage() {
  return (
    <MainLayout>
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-lg font-semibold mb-4">Retailers List</h1>
        <p className="text-gray-500 text-sm">
          Here you can manage your retailers list table and actions.
        </p>
      </div>
    </MainLayout>
  );
}
