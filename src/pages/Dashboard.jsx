import { Link } from "react-router-dom";
import { BudgetSummary } from "@/components/BudgetSummary";
import { ExpenseList } from "@/components/ExpenseList";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  BarChart3,
  Sparkles,
  ArrowRight,
  Calendar,
  Clock,
  Zap,
  History,
  Settings,
  Lightbulb,
} from "lucide-react";
import { useBudgetStore } from "@/store/useBudgetStore";

/**
 * Page Tableau de bord
 * Affiche un résumé du budget et les dépenses récentes
 */
export function Dashboard() {
  const monthlyIncome = useBudgetStore((state) => state.monthlyIncome);
  const expenses = useBudgetStore((state) => state.expenses);
  const deleteExpense = useBudgetStore((state) => state.deleteExpense);
  const getTotalExpenses = useBudgetStore((state) => state.getTotalExpenses);
  const getRemainingBalance = useBudgetStore(
    (state) => state.getRemainingBalance,
  );
  const getExpensesByCategory = useBudgetStore(
    (state) => state.getExpensesByCategory,
  );

  const totalExpenses = getTotalExpenses();
  const remainingBalance = getRemainingBalance();
  const expensesByCategory = getExpensesByCategory();

  const recentExpenses = [...expenses]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  const today = new Date();
  const greeting =
    today.getHours() < 12
      ? "Bonjour"
      : today.getHours() < 18
        ? "Bon après-midi"
        : "Bonsoir";

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="from-primary/90 via-primary to-primary/80 shadow-primary/25 relative overflow-hidden rounded-2xl bg-linear-to-br p-8 text-white shadow-2xl">
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

        <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="border-0 bg-white/20 text-white hover:bg-white/30"
              >
                <Zap className="mr-1 h-3 w-3" />
                SmartBudget
              </Badge>
              <Badge
                variant="secondary"
                className="border-0 bg-white/20 text-white hover:bg-white/30"
              >
                <Clock className="mr-1 h-3 w-3" />
                {today.toLocaleDateString("fr-FR", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}
              </Badge>
            </div>
            <h1 className="text-4xl font-bold tracking-tight">
              {greeting} ! 👋
            </h1>
            <p className="max-w-md text-lg text-white/80">
              Voici votre tableau de bord financier. Gérez votre budget
              intelligemment.
            </p>
          </div>
          <Link to="/add-expense">
            <Button
              size="lg"
              variant="secondary"
              className="gap-2 font-semibold shadow-lg transition-all hover:scale-105 hover:shadow-xl"
            >
              <Plus className="h-5 w-5" />
              Nouvelle dépense
            </Button>
          </Link>
        </div>
      </div>

      {/* Budget Summary */}
      <BudgetSummary
        income={monthlyIncome}
        totalExpenses={totalExpenses}
        remainingBalance={remainingBalance}
        expensesByCategory={expensesByCategory}
      />

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-4">
        <Link to="/statistics" className="group">
          <Card className="h-full border-2 border-transparent bg-linear-to-br from-blue-50 to-indigo-50 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/10 dark:from-blue-950/50 dark:to-indigo-950/50 dark:hover:border-blue-800">
            <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
              <div className="rounded-2xl bg-linear-to-br from-blue-500 to-indigo-600 p-4 shadow-lg shadow-blue-500/30 transition-transform group-hover:scale-110">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Statistiques</h3>
                <p className="text-muted-foreground text-sm">
                  Graphiques détaillés
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link to="/advice" className="group">
          <Card className="h-full border-2 border-transparent bg-linear-to-br from-purple-50 to-pink-50 transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg hover:shadow-purple-500/10 dark:from-purple-950/50 dark:to-pink-950/50 dark:hover:border-purple-800">
            <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
              <div className="rounded-2xl bg-linear-to-br from-purple-500 to-pink-600 p-4 shadow-lg shadow-purple-500/30 transition-transform group-hover:scale-110">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Assistant IA</h3>
                <p className="text-muted-foreground text-sm">
                  Conseils personnalisés
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link to="/history" className="group">
          <Card className="h-full border-2 border-transparent bg-linear-to-br from-amber-50 to-orange-50 transition-all duration-300 hover:-translate-y-1 hover:border-amber-200 hover:shadow-lg hover:shadow-amber-500/10 dark:from-amber-950/50 dark:to-orange-950/50 dark:hover:border-amber-800">
            <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
              <div className="rounded-2xl bg-linear-to-br from-amber-500 to-orange-600 p-4 shadow-lg shadow-amber-500/30 transition-transform group-hover:scale-110">
                <History className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Historique</h3>
                <p className="text-muted-foreground text-sm">
                  Toutes vos dépenses
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link to="/settings" className="group">
          <Card className="h-full border-2 border-transparent bg-linear-to-br from-slate-50 to-gray-100 transition-all duration-300 hover:-translate-y-1 hover:border-slate-200 hover:shadow-lg hover:shadow-slate-500/10 dark:from-slate-950/50 dark:to-gray-900/50 dark:hover:border-slate-700">
            <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
              <div className="rounded-2xl bg-linear-to-br from-slate-600 to-gray-700 p-4 shadow-lg shadow-slate-500/30 transition-transform group-hover:scale-110">
                <Settings className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Paramètres</h3>
                <p className="text-muted-foreground text-sm">Configuration</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Recent Expenses */}
      <Card className="border-0 shadow-xl shadow-black/5 dark:shadow-black/20">
        <CardHeader className="bg-muted/30 border-b">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="from-primary to-primary/80 shadow-primary/30 rounded-xl bg-linear-to-br p-2.5 shadow-lg">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl">Dépenses récentes</CardTitle>
                <CardDescription>Vos 5 dernières transactions</CardDescription>
              </div>
            </div>
            <Link to="/history">
              <Button
                variant="outline"
                className="hover:bg-primary gap-2 transition-colors hover:text-white"
              >
                Voir tout
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          {recentExpenses.length === 0 ? (
            <div className="py-12 text-center">
              <div className="bg-muted mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full">
                <Lightbulb className="text-muted-foreground h-8 w-8" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">
                Aucune dépense enregistrée
              </h3>
              <p className="text-muted-foreground mx-auto mb-4 max-w-sm">
                Commencez à suivre vos dépenses pour avoir une meilleure vision
                de vos finances.
              </p>
              <Link to="/add-expense">
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Ajouter votre première dépense
                </Button>
              </Link>
            </div>
          ) : (
            <ExpenseList
              expenses={recentExpenses}
              onExpenseDelete={deleteExpense}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default Dashboard;
