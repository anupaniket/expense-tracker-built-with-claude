"use client";

import { useState } from "react";
import { Expense, Category } from "@/lib/types";
import { CATEGORIES, CATEGORY_ICONS } from "@/lib/categories";
import { getTodayString } from "@/lib/utils";
import { X, Save, PlusCircle } from "lucide-react";

interface Props {
  onSave: (data: Omit<Expense, "id" | "createdAt">) => void;
  onCancel: () => void;
  initialData?: Expense;
  mode?: "add" | "edit";
}

interface FormState {
  date: string;
  amount: string;
  category: Category;
  description: string;
}

interface FormErrors {
  date?: string;
  amount?: string;
  description?: string;
}

export default function ExpenseForm({ onSave, onCancel, initialData, mode = "add" }: Props) {
  const [form, setForm] = useState<FormState>({
    date: initialData?.date ?? getTodayString(),
    amount: initialData?.amount.toString() ?? "",
    category: initialData?.category ?? "Food",
    description: initialData?.description ?? "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);

  function validate(): boolean {
    const newErrors: FormErrors = {};

    if (!form.date) newErrors.date = "Date is required";
    else if (form.date > getTodayString()) newErrors.date = "Date cannot be in the future";

    if (!form.amount) {
      newErrors.amount = "Amount is required";
    } else {
      const n = parseFloat(form.amount);
      if (isNaN(n) || n <= 0) newErrors.amount = "Amount must be a positive number";
      else if (n > 1_000_000) newErrors.amount = "Amount seems too large";
    }

    if (!form.description.trim()) {
      newErrors.description = "Description is required";
    } else if (form.description.trim().length < 3) {
      newErrors.description = "Description must be at least 3 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    // Small delay for UX feedback
    await new Promise((r) => setTimeout(r, 200));

    onSave({
      date: form.date,
      amount: parseFloat(parseFloat(form.amount).toFixed(2)),
      category: form.category,
      description: form.description.trim(),
    });
    setSaving(false);
  }

  function field(key: keyof FormState) {
    return {
      value: form[key],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
        setForm((prev) => ({ ...prev, [key]: e.target.value })),
    };
  }

  const inputClass = (error?: string) =>
    `w-full rounded-lg border px-3 py-2 text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 transition-colors ${
      error
        ? "border-red-300 focus:ring-red-200"
        : "border-gray-300 focus:ring-indigo-200 focus:border-indigo-400"
    }`;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-gray-900">
          {mode === "add" ? "Add New Expense" : "Edit Expense"}
        </h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600 transition-colors">
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Date */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Date</label>
            <input
              type="date"
              max={getTodayString()}
              {...field("date")}
              className={inputClass(errors.date)}
            />
            {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date}</p>}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Amount (USD)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">$</span>
              <input
                type="number"
                step="0.01"
                min="0.01"
                placeholder="0.00"
                {...field("amount")}
                className={`${inputClass(errors.amount)} pl-7`}
              />
            </div>
            {errors.amount && <p className="text-xs text-red-500 mt-1">{errors.amount}</p>}
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Category</label>
          <select {...field("category")} className={inputClass()}>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {CATEGORY_ICONS[cat]} {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Description</label>
          <input
            type="text"
            placeholder="What did you spend on?"
            maxLength={120}
            {...field("description")}
            className={inputClass(errors.description)}
          />
          {errors.description && (
            <p className="text-xs text-red-500 mt-1">{errors.description}</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-1">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            {saving ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : mode === "add" ? (
              <PlusCircle size={16} />
            ) : (
              <Save size={16} />
            )}
            {mode === "add" ? "Add Expense" : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
