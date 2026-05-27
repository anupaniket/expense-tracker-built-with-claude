"use client";

import { useState } from "react";
import { useExpenses } from "@/hooks/useExpenses";
import FilterBar from "./FilterBar";
import ExpenseList from "./ExpenseList";
import { PlusCircle } from "lucide-react";

export default function ExpensesClient() {
  const {
    filteredExpenses,
    filters,
    setFilters,
    addExpense,
    updateExpense,
    deleteExpense,
    resetFilters,
    isLoaded,
  } = useExpenses();

  const [showForm, setShowForm] = useState(false);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <div className="w-8 h-8 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage and review your spending</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          disabled={showForm}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
        >
          <PlusCircle size={16} />
          <span className="hidden sm:block">Add Expense</span>
        </button>
      </div>

      <FilterBar filters={filters} onChange={setFilters} onReset={resetFilters} />

      <ExpenseList
        expenses={filteredExpenses}
        onAdd={addExpense}
        onUpdate={updateExpense}
        onDelete={deleteExpense}
        showAddForm={showForm}
        onCloseForm={() => setShowForm(false)}
      />
    </div>
  );
}
