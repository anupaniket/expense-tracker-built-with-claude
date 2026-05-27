"use client";

import { Expense } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { CATEGORY_ICONS, CATEGORY_BG } from "@/lib/categories";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Props {
  expenses: Expense[];
}

export default function RecentExpenses({ expenses }: Props) {
  const recent = expenses.slice(0, 5);

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <h3 className="font-semibold text-gray-900">Recent Expenses</h3>
        <Link
          href="/expenses"
          className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-700 font-medium"
        >
          View all <ArrowRight size={12} />
        </Link>
      </div>

      {recent.length === 0 ? (
        <div className="py-10 text-center text-sm text-gray-400">No expenses yet</div>
      ) : (
        <div className="divide-y divide-gray-50">
          {recent.map((expense) => (
            <div key={expense.id} className="flex items-center gap-3 px-5 py-3">
              <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-base flex-shrink-0">
                {CATEGORY_ICONS[expense.category]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {expense.description}
                </p>
                <p className="text-xs text-gray-500">{formatDate(expense.date)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">
                  {formatCurrency(expense.amount)}
                </p>
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${CATEGORY_BG[expense.category]}`}
                >
                  {expense.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
