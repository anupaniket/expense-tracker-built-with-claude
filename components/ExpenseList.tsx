"use client";

import { useState } from "react";
import { Expense } from "@/lib/types";
import { exportToCSV } from "@/lib/utils";
import ExpenseRow from "./ExpenseRow";
import ExpenseForm from "./ExpenseForm";
import DeleteConfirm from "./DeleteConfirm";
import { Download, InboxIcon } from "lucide-react";

interface Props {
  expenses: Expense[];
  onAdd: (data: Omit<Expense, "id" | "createdAt">) => void;
  onUpdate: (id: string, data: Omit<Expense, "id" | "createdAt">) => void;
  onDelete: (id: string) => void;
  showAddForm: boolean;
  onCloseForm: () => void;
}

export default function ExpenseList({
  expenses,
  onAdd,
  onUpdate,
  onDelete,
  showAddForm,
  onCloseForm,
}: Props) {
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  function handleAdd(data: Omit<Expense, "id" | "createdAt">) {
    onAdd(data);
    onCloseForm();
  }

  function handleUpdate(data: Omit<Expense, "id" | "createdAt">) {
    if (!editingExpense) return;
    onUpdate(editingExpense.id, data);
    setEditingExpense(null);
  }

  function handleDelete() {
    if (!deletingId) return;
    onDelete(deletingId);
    setDeletingId(null);
  }

  if (showAddForm) {
    return (
      <ExpenseForm mode="add" onSave={handleAdd} onCancel={onCloseForm} />
    );
  }

  if (editingExpense) {
    return (
      <ExpenseForm
        mode="edit"
        initialData={editingExpense}
        onSave={handleUpdate}
        onCancel={() => setEditingExpense(null)}
      />
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <p className="text-sm font-medium text-gray-700">
          {expenses.length} expense{expenses.length !== 1 ? "s" : ""}
        </p>
        {expenses.length > 0 && (
          <button
            onClick={() => exportToCSV(expenses)}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-indigo-600 transition-colors px-2 py-1 rounded hover:bg-indigo-50"
          >
            <Download size={13} />
            Export CSV
          </button>
        )}
      </div>

      {/* List */}
      {expenses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
          <InboxIcon size={40} strokeWidth={1} />
          <p className="mt-3 text-sm font-medium">No expenses found</p>
          <p className="text-xs mt-1">Try adjusting your filters or add a new expense</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-50 px-1 py-1">
          {expenses.map((expense) => (
            <ExpenseRow
              key={expense.id}
              expense={expense}
              onEdit={setEditingExpense}
              onDelete={setDeletingId}
            />
          ))}
        </div>
      )}

      {deletingId && (
        <DeleteConfirm
          onConfirm={handleDelete}
          onCancel={() => setDeletingId(null)}
        />
      )}
    </div>
  );
}
