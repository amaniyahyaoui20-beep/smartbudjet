import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  BarChart3,
  PieChart,
  Activity,
  Wallet,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
} from "lucide-react";
import {
  CategoryPieChart,
  CategoryBarChart,
  ExpenseLineChart,
} from "@/components/Charts";
import { useBudgetStore } from "@/store/useBudgetStore";

/**
 * Page Statistiques
 * Graphiques et analyses des dépenses avec design moderne
 */
export function Statistics() {
  const monthlyIncome = useBudgetStore((state) => state.monthlyIncome);
  const expenses = useBudgetStore((state) => state.expenses);
  const getTotalExpenses = useBudgetStore((state) => state.getTotalExpenses);
  const getExpensesByCategory = useBudgetStore(
    (state) => state.getExpensesByCategory,
  );
  const getExpensesByDate = useBudgetStore((state) => state.getExpensesByDate);

  const totalExpenses = getTotalExpenses();
  const expensesByCategory = getExpensesByCategory();
  const expensesByDate = getExpensesByDate();

  const savingsRate =
    monthlyIncome > 0
      ? (((monthlyIncome - totalExpenses) / monthlyIncome) * 100).toFixed(1)
      : 0;

  const topCategory = expensesByCategory.reduce(
    (max, cat) => (cat.value > max.value ? cat : max),
    { name: "Aucune", value: 0 },
  );

  const avgExpense = expenses.length > 0 ? totalExpenses / expenses.length : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 p-8 text-white shadow-2xl shadow-indigo-500/25">
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

        <div className="relative">
          <div className="mb-4 flex items-center gap-2">
            <Badge className="border-0 bg-white/20 text-white hover:bg-white/30">
              <BarChart3 className="mr-1 h-3 w-3" />
              Analyse
            </Badge>
            <Badge className="border-0 bg-white/20 text-white hover:bg-white/30">
              <Activity className="mr-1 h-3 w-3" />
              En temps réel
            </Badge>
          </div>
          <h1 className="mb-2 text-4xl font-bold tracking-tight">
            Statistiques
          </h1>
          <p className="max-w-md text-lg text-white/80">
            Analysez vos habitudes de dépenses et optimisez votre budget.
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Savings Rate */}
        <Card className="group relative overflow-hidden border-0 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div
            className={`absolute inset-0 bg-linear-to-br ${Number(savingsRate) >= 0 ? "from-emerald-500/10 to-teal-500/10" : "from-red-500/10 to-rose-500/10"}`}
          />
          <CardHeader className="relative pb-2">
            <CardTitle className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
              <Target className="h-4 w-4" />
              Taux d&apos;épargne
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <div className="flex items-center gap-2">
              {Number(savingsRate) >= 0 ? (
                <div className="rounded-full bg-emerald-100 p-1.5 dark:bg-emerald-900/30">
                  <ArrowUpRight className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                </div>
              ) : (
                <div className="rounded-full bg-red-100 p-1.5 dark:bg-red-900/30">
                  <ArrowDownRight className="h-4 w-4 text-red-600 dark:text-red-400" />
                </div>
              )}
              <span
                className={`text-3xl font-bold ${Number(savingsRate) >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}
              >
                {savingsRate}%
              </span>
            </div>
            <Progress
              value={Math.max(0, Math.min(100, Number(savingsRate)))}
              className="mt-3 h-2"
            />
          </CardContent>
        </Card>

        {/* Total Expenses */}
        <Card className="group relative overflow-hidden border-0 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="absolute inset-0 bg-linear-to-br from-rose-500/10 to-orange-500/10" />
          <CardHeader className="relative pb-2">
            <CardTitle className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
              <Wallet className="h-4 w-4" />
              Total dépensé
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <span className="text-3xl font-bold">
              {totalExpenses.toFixed(2)} €
            </span>
            <p className="text-muted-foreground mt-1 text-sm">
              {expenses.length} transaction{expenses.length > 1 ? "s" : ""}
            </p>
          </CardContent>
        </Card>

        {/* Average Expense */}
        <Card className="group relative overflow-hidden border-0 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="absolute inset-0 bg-linear-to-br from-blue-500/10 to-cyan-500/10" />
          <CardHeader className="relative pb-2">
            <CardTitle className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
              <Zap className="h-4 w-4" />
              Moyenne/dépense
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <span className="text-3xl font-bold">
              {avgExpense.toFixed(2)} €
            </span>
            <p className="text-muted-foreground mt-1 text-sm">
              Par transaction
            </p>
          </CardContent>
        </Card>

        {/* Top Category */}
        <Card className="group relative overflow-hidden border-0 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="absolute inset-0 bg-linear-to-br from-violet-500/10 to-purple-500/10" />
          <CardHeader className="relative pb-2">
            <CardTitle className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
              <PieChart className="h-4 w-4" />
              Top catégorie
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <span className="block truncate text-2xl font-bold">
              {topCategory.name}
            </span>
            <p className="text-muted-foreground mt-1 text-sm">
              {topCategory.value.toFixed(2)} € dépensés
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Pie Chart */}
        <Card className="overflow-hidden border-0 shadow-xl shadow-black/5 dark:shadow-black/20">
          <CardHeader className="border-b bg-linear-to-r from-violet-500/5 to-purple-500/5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-linear-to-br from-violet-500 to-purple-600 p-2.5 shadow-lg shadow-violet-500/30">
                <PieChart className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle>Répartition par catégorie</CardTitle>
                <CardDescription>Distribution de vos dépenses</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {expensesByCategory.some((cat) => cat.value > 0) ? (
              <CategoryPieChart data={expensesByCategory} />
            ) : (
              <div className="text-muted-foreground flex h-[300px] flex-col items-center justify-center">
                <div className="bg-muted/50 mb-4 rounded-full p-4">
                  <PieChart className="h-8 w-8 opacity-50" />
                </div>
                <p>Aucune donnée à afficher</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Bar Chart */}
        <Card className="overflow-hidden border-0 shadow-xl shadow-black/5 dark:shadow-black/20">
          <CardHeader className="border-b bg-linear-to-r from-blue-500/5 to-cyan-500/5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-linear-to-br from-blue-500 to-cyan-600 p-2.5 shadow-lg shadow-blue-500/30">
                <BarChart3 className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle>Dépenses par catégorie</CardTitle>
                <CardDescription>Comparaison des montants</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {expensesByCategory.some((cat) => cat.value > 0) ? (
              <CategoryBarChart data={expensesByCategory} />
            ) : (
              <div className="text-muted-foreground flex h-[300px] flex-col items-center justify-center">
                <div className="bg-muted/50 mb-4 rounded-full p-4">
                  <BarChart3 className="h-8 w-8 opacity-50" />
                </div>
                <p>Aucune donnée à afficher</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Line Chart - Full Width */}
      <Card className="overflow-hidden border-0 shadow-xl shadow-black/5 dark:shadow-black/20">
        <CardHeader className="border-b bg-linear-to-r from-emerald-500/5 to-teal-500/5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-linear-to-br from-emerald-500 to-teal-600 p-2.5 shadow-lg shadow-emerald-500/30">
              <Activity className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle>Évolution des dépenses</CardTitle>
              <CardDescription>Vos dépenses au fil du temps</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          {expensesByDate.length > 0 ? (
            <ExpenseLineChart data={expensesByDate} />
          ) : (
            <div className="text-muted-foreground flex h-[300px] flex-col items-center justify-center">
              <div className="bg-muted/50 mb-4 rounded-full p-4">
                <Activity className="h-8 w-8 opacity-50" />
              </div>
              <p>Aucune donnée à afficher</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default Statistics;
