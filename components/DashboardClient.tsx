"use client";

import { useState } from "react";
import { useExpenses } from "@/hooks/useExpenses";
import SummaryCards from "./SummaryCards";
import CategoryChart from "./CategoryChart";
import MonthlyChart from "./MonthlyChart";
import RecentExpenses from "./RecentExpenses";
import ExpenseForm from "./ExpenseForm";
import { PlusCircle } from "lucide-react";

export default function DashboardClient() {
  const { expenses, addExpense, isLoaded } = useExpenses();
  const [showForm, setShowForm] = useState(false);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <div className="w-8 h-8 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">Your spending overview</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
        >
          <PlusCircle size={16} />
          <span className="hidden sm:block">Add Expense</span>
        </button>
      </div>

      {/* Quick-add form */}
      {showForm && (
        <ExpenseForm
          mode="add"
          onSave={(data) => { addExpense(data); setShowForm(false); }}
          onCancel={() => setShowForm(false)}
        />
      )}

      {/* Summary cards */}
      <SummaryCards expenses={expenses} />

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Spending by Category</h3>
          <CategoryChart expenses={expenses} />
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Monthly Spending</h3>
          <MonthlyChart expenses={expenses} />
        </div>
      </div>

      {/* Recent expenses */}
      <RecentExpenses expenses={expenses} />
    </div>
  );
}
