import { useState } from "react";
import { ExpenseForm } from "@/components/ExpenseForm";
import { ExpenseList } from "@/components/ExpenseList";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useBudgetStore } from "@/store/useBudgetStore";
import { Receipt, TrendingDown, Calendar, List } from "lucide-react";

/**
 * Page d&apos;ajout de dépenses
 * Formulaire et liste des dépenses avec design moderne
 */
export function AddExpense() {
  const categories = useBudgetStore((state) => state.categories);
  const expenses = useBudgetStore((state) => state.expenses);
  const addExpense = useBudgetStore((state) => state.addExpense);
  const deleteExpense = useBudgetStore((state) => state.deleteExpense);
  const getTotalExpenses = useBudgetStore((state) => state.getTotalExpenses);

  const totalExpenses = getTotalExpenses();
  const todayExpenses = expenses
    .filter(
      (e) => new Date(e.date).toDateString() === new Date().toDateString(),
    )
    .reduce((sum, e) => sum + e.amount, 0);

  const [visibleCount, setVisibleCount] = useState(10);
  const recentSorted = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date));
  const visibleExpenses = recentSorted.slice(0, visibleCount);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-rose-500 via-pink-500 to-purple-600 p-8 text-white shadow-2xl shadow-rose-500/25">
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

        <div className="relative">
          <div className="mb-4 flex items-center gap-2">
            <Badge className="border-0 bg-white/20 text-white hover:bg-white/30">
              <Receipt className="mr-1 h-3 w-3" />
              Gestion des dépenses
            </Badge>
          </div>
          <h1 className="mb-2 text-4xl font-bold tracking-tight">
            Ajouter une dépense
          </h1>
          <p className="max-w-md text-lg text-white/80">
            Enregistrez vos dépenses pour garder le contrôle de votre budget.
          </p>

          {/* Quick Stats */}
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-1 flex items-center gap-2 text-sm text-white/70">
                <Calendar className="h-4 w-4" />
                Aujourd&apos;hui
              </div>
              <p className="text-2xl font-bold">{todayExpenses.toFixed(2)} €</p>
            </div>
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-1 flex items-center gap-2 text-sm text-white/70">
                <TrendingDown className="h-4 w-4" />
                Ce mois
              </div>
              <p className="text-2xl font-bold">{totalExpenses.toFixed(2)} €</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-8 lg:grid-cols-5">
        {/* Form Column */}
        <div className="lg:sticky lg:top-24 lg:col-span-2 lg:self-start">
          <ExpenseForm categories={categories} onExpenseAdd={addExpense} />
        </div>

        {/* Expenses List Column */}
        <div className="lg:col-span-3">
          <Card className="border-0 shadow-xl shadow-black/5 dark:shadow-black/20">
            <CardHeader className="bg-muted/30 border-b">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-linear-to-br from-violet-500 to-purple-600 p-2.5 shadow-lg shadow-violet-500/30">
                  <List className="h-5 w-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl">Vos dépenses</CardTitle>
                  <CardDescription>
                    {expenses.length === 0
                      ? "Aucune dépense enregistrée"
                      : `${expenses.length} dépense${expenses.length > 1 ? "s" : ""} enregistrée${expenses.length > 1 ? "s" : ""}`}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <>
                <ExpenseList
                  expenses={visibleExpenses}
                  onExpenseDelete={deleteExpense}
                />

                {expenses.length > visibleCount && (
                  <div className="pt-4 text-center">
                    <button
                      className="inline-flex items-center rounded-md border px-3 py-2 text-sm font-medium"
                      onClick={() => setVisibleCount((v) => v + 10)}
                    >
                      Afficher 10 de plus
                    </button>
                  </div>
                )}
              </>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default AddExpense;
