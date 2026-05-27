"use client";

import { Expense } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { CATEGORY_BG, CATEGORY_ICONS } from "@/lib/categories";
import { Pencil, Trash2 } from "lucide-react";

interface Props {
  expense: Expense;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export default function ExpenseRow({ expense, onEdit, onDelete }: Props) {
  return (
    <div className="flex items-center gap-4 py-3 px-4 hover:bg-gray-50 rounded-lg transition-colors group">
      {/* Icon */}
      <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center text-lg flex-shrink-0">
        {CATEGORY_ICONS[expense.category]}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{expense.description}</p>
        <p className="text-xs text-gray-500">{formatDate(expense.date)}</p>
      </div>

      {/* Category badge */}
      <span
        className={`hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${CATEGORY_BG[expense.category]}`}
      >
        {expense.category}
      </span>

      {/* Amount */}
      <span className="text-sm font-semibold text-gray-900 min-w-[70px] text-right">
        {formatCurrency(expense.amount)}
      </span>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(expense)}
          className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
          title="Edit"
        >
          <Pencil size={14} />
        </button>
        <button
          onClick={() => onDelete(expense.id)}
          className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
          title="Delete"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
