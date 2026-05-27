"use client";

import { Expense } from "@/lib/types";
import { formatCurrency, getCurrentMonthExpenses, getCategorySummaries } from "@/lib/utils";
import { CATEGORY_ICONS } from "@/lib/categories";
import { TrendingUp, Calendar, DollarSign, Tag } from "lucide-react";

interface Props {
  expenses: Expense[];
}

export default function SummaryCards({ expenses }: Props) {
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const monthExpenses = getCurrentMonthExpenses(expenses);
  const monthTotal = monthExpenses.reduce((s, e) => s + e.amount, 0);
  const summaries = getCategorySummaries(expenses);
  const topCategory = summaries[0];

  const cards = [
    {
      label: "Total Spending",
      value: formatCurrency(total),
      sub: `${expenses.length} expense${expenses.length !== 1 ? "s" : ""}`,
      icon: DollarSign,
      color: "bg-indigo-50 text-indigo-600",
      border: "border-indigo-100",
    },
    {
      label: "This Month",
      value: formatCurrency(monthTotal),
      sub: `${monthExpenses.length} expense${monthExpenses.length !== 1 ? "s" : ""}`,
      icon: Calendar,
      color: "bg-emerald-50 text-emerald-600",
      border: "border-emerald-100",
    },
    {
      label: "Top Category",
      value: topCategory ? topCategory.category : "—",
      sub: topCategory
        ? `${formatCurrency(topCategory.total)} (${topCategory.percentage.toFixed(0)}%)`
        : "No data",
      icon: Tag,
      color: "bg-amber-50 text-amber-600",
      border: "border-amber-100",
      emoji: topCategory ? CATEGORY_ICONS[topCategory.category] : undefined,
    },
    {
      label: "Avg per Expense",
      value: expenses.length > 0 ? formatCurrency(total / expenses.length) : "—",
      sub: `across ${expenses.length} expense${expenses.length !== 1 ? "s" : ""}`,
      icon: TrendingUp,
      color: "bg-purple-50 text-purple-600",
      border: "border-purple-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className={`bg-white rounded-xl border ${card.border} p-5 flex items-start gap-4 shadow-sm`}
          >
            <div className={`w-10 h-10 rounded-lg ${card.color} flex items-center justify-center flex-shrink-0`}>
              <Icon size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                {card.label}
              </p>
              <p className="text-xl font-bold text-gray-900 mt-0.5">
                {card.emoji ? `${card.emoji} ${card.value}` : card.value}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">{card.sub}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
