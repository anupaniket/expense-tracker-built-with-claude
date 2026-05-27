import { format, parseISO, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";
import { Expense, CategorySummary, MonthlySummary, ExpenseFilters } from "./types";

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return format(parseISO(dateStr), "MMM d, yyyy");
}

export function formatMonth(monthStr: string): string {
  return format(parseISO(monthStr + "-01"), "MMMM yyyy");
}

export function generateId(): string {
  return crypto.randomUUID();
}

export function getTodayString(): string {
  return format(new Date(), "yyyy-MM-dd");
}

export function getCurrentMonthString(): string {
  return format(new Date(), "yyyy-MM");
}

export function filterExpenses(expenses: Expense[], filters: ExpenseFilters): Expense[] {
  return expenses.filter((expense) => {
    if (
      filters.search &&
      !expense.description.toLowerCase().includes(filters.search.toLowerCase())
    ) {
      return false;
    }

    if (filters.category !== "All" && expense.category !== filters.category) {
      return false;
    }

    if (filters.dateFrom && expense.date < filters.dateFrom) {
      return false;
    }

    if (filters.dateTo && expense.date > filters.dateTo) {
      return false;
    }

    return true;
  });
}

export function getCategorySummaries(expenses: Expense[]): CategorySummary[] {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const grouped = new Map<string, { total: number; count: number }>();

  for (const expense of expenses) {
    const existing = grouped.get(expense.category) ?? { total: 0, count: 0 };
    grouped.set(expense.category, {
      total: existing.total + expense.amount,
      count: existing.count + 1,
    });
  }

  return Array.from(grouped.entries())
    .map(([category, data]) => ({
      category: category as CategorySummary["category"],
      total: data.total,
      count: data.count,
      percentage: total > 0 ? (data.total / total) * 100 : 0,
    }))
    .sort((a, b) => b.total - a.total);
}

export function getMonthlySummaries(expenses: Expense[]): MonthlySummary[] {
  const grouped = new Map<string, { total: number; count: number }>();

  for (const expense of expenses) {
    const month = expense.date.slice(0, 7);
    const existing = grouped.get(month) ?? { total: 0, count: 0 };
    grouped.set(month, {
      total: existing.total + expense.amount,
      count: existing.count + 1,
    });
  }

  return Array.from(grouped.entries())
    .map(([month, data]) => ({ month, total: data.total, count: data.count }))
    .sort((a, b) => a.month.localeCompare(b.month));
}

export function getCurrentMonthExpenses(expenses: Expense[]): Expense[] {
  const now = new Date();
  const start = startOfMonth(now);
  const end = endOfMonth(now);

  return expenses.filter((e) => {
    const date = parseISO(e.date);
    return isWithinInterval(date, { start, end });
  });
}

export function exportToCSV(expenses: Expense[]): void {
  const headers = ["Date", "Description", "Category", "Amount"];
  const rows = expenses.map((e) => [
    e.date,
    `"${e.description.replace(/"/g, '""')}"`,
    e.category,
    e.amount.toFixed(2),
  ]);

  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `expenses-${format(new Date(), "yyyy-MM-dd")}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
