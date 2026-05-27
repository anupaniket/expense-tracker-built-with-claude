"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Expense } from "@/lib/types";
import { getMonthlySummaries, formatCurrency } from "@/lib/utils";
import { format, parseISO } from "date-fns";

interface Props {
  expenses: Expense[];
}

export default function MonthlyChart({ expenses }: Props) {
  const summaries = getMonthlySummaries(expenses).slice(-6);

  if (summaries.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 text-gray-400 text-sm">
        No data to display
      </div>
    );
  }

  const data = summaries.map((s) => ({
    month: format(parseISO(s.month + "-01"), "MMM yy"),
    total: s.total,
    count: s.count,
  }));

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 11, fill: "#6b7280" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: "#6b7280" }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `$${v}`}
          width={45}
        />
        <Tooltip
          formatter={(value) => [formatCurrency(Number(value)), "Total"]}
          contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "12px" }}
          cursor={{ fill: "#f5f3ff" }}
        />
        <Bar dataKey="total" fill="#6366f1" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
