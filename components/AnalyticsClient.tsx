"use client";

import { useExpenses } from "@/hooks/useExpenses";
import CategoryChart from "./CategoryChart";
import MonthlyChart from "./MonthlyChart";
import { getCategorySummaries, formatCurrency, exportToCSV } from "@/lib/utils";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "@/lib/categories";
import { Download } from "lucide-react";

export default function AnalyticsClient() {
  const { expenses, isLoaded } = useExpenses();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <div className="w-8 h-8 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

  const summaries = getCategorySummaries(expenses);
  const total = expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-sm text-gray-500 mt-0.5">Understand your spending patterns</p>
        </div>
        {expenses.length > 0 && (
          <button
            onClick={() => exportToCSV(expenses)}
            className="flex items-center gap-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
          >
            <Download size={15} />
            Export CSV
          </button>
        )}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 mb-1">Spending by Category</h3>
          <p className="text-xs text-gray-500 mb-4">All time breakdown</p>
          <CategoryChart expenses={expenses} />
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 mb-1">Monthly Trend</h3>
          <p className="text-xs text-gray-500 mb-4">Last 6 months</p>
          <MonthlyChart expenses={expenses} />
        </div>
      </div>

      {/* Category breakdown table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <h3 className="font-semibold text-gray-900 mb-4">Category Breakdown</h3>

        {summaries.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">No data available</p>
        ) : (
          <div className="space-y-3">
            {summaries.map((s) => (
              <div key={s.category}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{CATEGORY_ICONS[s.category]}</span>
                    <span className="text-sm font-medium text-gray-800">{s.category}</span>
                    <span className="text-xs text-gray-400">
                      {s.count} expense{s.count !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-semibold text-gray-900">
                      {formatCurrency(s.total)}
                    </span>
                    <span className="text-xs text-gray-400 ml-2">
                      {s.percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-500"
                    style={{
                      width: `${s.percentage}%`,
                      backgroundColor: CATEGORY_COLORS[s.category],
                    }}
                  />
                </div>
              </div>
            ))}

            <div className="border-t border-gray-100 pt-3 flex justify-between">
              <span className="text-sm font-semibold text-gray-700">Total</span>
              <span className="text-sm font-bold text-gray-900">{formatCurrency(total)}</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick stats */}
      {expenses.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Total Expenses", value: expenses.length.toString() },
            { label: "Highest Single", value: formatCurrency(Math.max(...expenses.map((e) => e.amount))) },
            { label: "Lowest Single", value: formatCurrency(Math.min(...expenses.map((e) => e.amount))) },
            { label: "Categories Used", value: summaries.length.toString() },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 text-center">
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
