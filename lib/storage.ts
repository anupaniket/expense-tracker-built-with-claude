import { Expense } from "./types";

const STORAGE_KEY = "expense-tracker-expenses";

export function loadExpenses(): Expense[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultExpenses();
    return JSON.parse(raw) as Expense[];
  } catch {
    return [];
  }
}

export function saveExpenses(expenses: Expense[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

// Seed data so the app looks populated on first load
function getDefaultExpenses(): Expense[] {
  const today = new Date();
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  const daysAgo = (n: number) => {
    const d = new Date(today);
    d.setDate(d.getDate() - n);
    return fmt(d);
  };

  const seed: Expense[] = [
    { id: "1", date: daysAgo(1), amount: 12.5, category: "Food", description: "Lunch at Chipotle", createdAt: new Date().toISOString() },
    { id: "2", date: daysAgo(2), amount: 45.0, category: "Transportation", description: "Gas station fill-up", createdAt: new Date().toISOString() },
    { id: "3", date: daysAgo(3), amount: 14.99, category: "Entertainment", description: "Netflix subscription", createdAt: new Date().toISOString() },
    { id: "4", date: daysAgo(4), amount: 87.32, category: "Shopping", description: "Amazon order", createdAt: new Date().toISOString() },
    { id: "5", date: daysAgo(5), amount: 120.0, category: "Bills", description: "Electric bill", createdAt: new Date().toISOString() },
    { id: "6", date: daysAgo(6), amount: 8.75, category: "Food", description: "Coffee and pastry", createdAt: new Date().toISOString() },
    { id: "7", date: daysAgo(8), amount: 35.0, category: "Transportation", description: "Uber rides", createdAt: new Date().toISOString() },
    { id: "8", date: daysAgo(10), amount: 25.0, category: "Entertainment", description: "Movie tickets", createdAt: new Date().toISOString() },
    { id: "9", date: daysAgo(12), amount: 62.4, category: "Food", description: "Grocery store", createdAt: new Date().toISOString() },
    { id: "10", date: daysAgo(14), amount: 199.99, category: "Shopping", description: "New headphones", createdAt: new Date().toISOString() },
    { id: "11", date: daysAgo(15), amount: 85.0, category: "Bills", description: "Internet bill", createdAt: new Date().toISOString() },
    { id: "12", date: daysAgo(18), amount: 22.0, category: "Food", description: "Thai takeout", createdAt: new Date().toISOString() },
    { id: "13", date: daysAgo(20), amount: 15.0, category: "Other", description: "Parking fee", createdAt: new Date().toISOString() },
    { id: "14", date: daysAgo(22), amount: 9.99, category: "Entertainment", description: "Spotify subscription", createdAt: new Date().toISOString() },
    { id: "15", date: daysAgo(25), amount: 150.0, category: "Bills", description: "Phone bill", createdAt: new Date().toISOString() },
  ];

  saveExpenses(seed);
  return seed;
}
