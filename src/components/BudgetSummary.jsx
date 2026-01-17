/**
 * BudgetSummary Component
 * Displays a beautiful overview of income, expenses, and remaining balance
 */
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  AlertTriangle,
  Sparkles,
  Target,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { formatCurrency } from "@/utils/calculations";

export function BudgetSummary({
  income,
  totalExpenses,
  remainingBalance,
  expensesByCategory,
}) {
  const spendingPercentage =
    income > 0 ? Math.min((totalExpenses / income) * 100, 100) : 0;
  const savingsPercentage =
    income > 0 ? Math.max((remainingBalance / income) * 100, 0) : 0;

  const isDeficit = remainingBalance < 0;
  const isWarning = spendingPercentage > 70 && !isDeficit;

  const topCategory = Array.isArray(expensesByCategory)
    ? [...expensesByCategory].sort((a, b) => b.value - a.value)[0]
    : null;

  return (
    <TooltipProvider>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Income Card */}
        <Card className="group relative overflow-hidden border-0 bg-linear-to-br from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-500/30">
          <div className="absolute inset-0 bg-linear-to-br from-white/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-white/10" />
          <div className="absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-white/5" />
          <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-emerald-100">
              Revenu Mensuel
            </CardTitle>
            <div className="rounded-full bg-white/20 p-2">
              <Wallet className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-3xl font-bold tracking-tight">
              {formatCurrency(income)}
            </div>
            <div className="mt-2 flex items-center gap-1 text-sm text-emerald-100">
              <ArrowUpRight className="h-4 w-4" />
              <span>Votre revenu net</span>
            </div>
          </CardContent>
        </Card>

        {/* Expenses Card */}
        <Card className="group relative overflow-hidden border-0 bg-linear-to-br from-rose-500 to-rose-600 text-white shadow-lg shadow-rose-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-rose-500/30">
          <div className="absolute inset-0 bg-linear-to-br from-white/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-white/10" />
          <div className="absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-white/5" />
          <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-rose-100">
              Total Dépenses
            </CardTitle>
            <div className="rounded-full bg-white/20 p-2">
              <TrendingDown className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-3xl font-bold tracking-tight">
              {formatCurrency(totalExpenses)}
            </div>
            <div className="mt-3">
              <div className="mb-1 flex justify-between text-xs text-rose-100">
                <span>Utilisé</span>
                <span>{spendingPercentage.toFixed(1)}%</span>
              </div>
              <Progress
                value={spendingPercentage}
                className="h-2 bg-white/20 [&>div]:bg-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Balance Card */}
        <Card
          className={`group relative overflow-hidden border-0 shadow-lg transition-all duration-300 hover:-translate-y-1 ${
            isDeficit
              ? "bg-linear-to-br from-red-500 to-red-600 text-white shadow-red-500/20 hover:shadow-xl hover:shadow-red-500/30"
              : isWarning
                ? "bg-linear-to-br from-amber-500 to-orange-500 text-white shadow-amber-500/20 hover:shadow-xl hover:shadow-amber-500/30"
                : "bg-linear-to-br from-blue-500 to-indigo-600 text-white shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30"
          }`}
        >
          <div className="absolute inset-0 bg-linear-to-br from-white/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-white/10" />
          <div className="absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-white/5" />
          <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">
              Solde Restant
            </CardTitle>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="cursor-help rounded-full bg-white/20 p-2">
                  {isDeficit ? (
                    <AlertTriangle className="h-4 w-4" />
                  ) : (
                    <PiggyBank className="h-4 w-4" />
                  )}
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>
                  {isDeficit
                    ? "Budget dépassé!"
                    : isWarning
                      ? "Attention aux dépenses"
                      : "Budget sain"}
                </p>
              </TooltipContent>
            </Tooltip>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-3xl font-bold tracking-tight">
              {formatCurrency(remainingBalance)}
            </div>
            <div className="mt-2 flex items-center gap-2 text-sm opacity-90">
              {isDeficit ? (
                <>
                  <AlertTriangle className="h-4 w-4" />
                  <span>Budget dépassé!</span>
                </>
              ) : isWarning ? (
                <>
                  <Target className="h-4 w-4" />
                  <span>Marge faible</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>{savingsPercentage.toFixed(0)}% épargné</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Top Category Card */}
        <Card className="group relative overflow-hidden border-0 bg-linear-to-br from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-500/30">
          <div className="absolute inset-0 bg-linear-to-br from-white/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-white/10" />
          <div className="absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-white/5" />
          <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-violet-100">
              Top Catégorie
            </CardTitle>
            <div className="rounded-full bg-white/20 p-2">
              <TrendingUp className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            {topCategory && topCategory.value > 0 ? (
              <>
                <div className="truncate text-2xl font-bold tracking-tight">
                  {topCategory.name}
                </div>
                <div className="mt-2 flex items-center gap-1 text-sm text-violet-100">
                  <ArrowDownRight className="h-4 w-4" />
                  <span>{formatCurrency(topCategory.value)}</span>
                </div>
              </>
            ) : (
              <>
                <div className="text-2xl font-bold text-white/60">—</div>
                <p className="mt-2 text-sm text-violet-100">Aucune dépense</p>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </TooltipProvider>
  );
}

export default BudgetSummary;
