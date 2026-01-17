/**
 * ExpenseList Component
 * Displays a beautiful list of expenses with animations
 */
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Trash2,
  Calendar,
  ShoppingCart,
  Car,
  Home,
  Gamepad2,
  Heart,
  ShoppingBag,
  Receipt,
  MoreHorizontal,
  Utensils,
} from "lucide-react";
import { formatCurrency } from "@/utils/calculations";
import { cn } from "@/lib/utils";

const categoryConfig = {
  Alimentation: {
    icon: Utensils,
    gradient: "from-orange-500 to-amber-500",
    bg: "bg-linear-to-r from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30",
    badge:
      "bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300 border-orange-200 dark:border-orange-800",
  },
  Transport: {
    icon: Car,
    gradient: "from-blue-500 to-cyan-500",
    bg: "bg-linear-to-r from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30",
    badge:
      "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 border-blue-200 dark:border-blue-800",
  },
  Loyer: {
    icon: Home,
    gradient: "from-purple-500 to-violet-500",
    bg: "bg-linear-to-r from-purple-50 to-violet-50 dark:from-purple-950/30 dark:to-violet-950/30",
    badge:
      "bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300 border-purple-200 dark:border-purple-800",
  },
  Divertissement: {
    icon: Gamepad2,
    gradient: "from-pink-500 to-rose-500",
    bg: "bg-linear-to-r from-pink-50 to-rose-50 dark:from-pink-950/30 dark:to-rose-950/30",
    badge:
      "bg-pink-100 text-pink-700 dark:bg-pink-900/50 dark:text-pink-300 border-pink-200 dark:border-pink-800",
  },
  Santé: {
    icon: Heart,
    gradient: "from-red-500 to-rose-500",
    bg: "bg-linear-to-r from-red-50 to-rose-50 dark:from-red-950/30 dark:to-rose-950/30",
    badge:
      "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300 border-red-200 dark:border-red-800",
  },
  Shopping: {
    icon: ShoppingBag,
    gradient: "from-emerald-500 to-teal-500",
    bg: "bg-linear-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30",
    badge:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
  },
  Factures: {
    icon: Receipt,
    gradient: "from-indigo-500 to-blue-500",
    bg: "bg-linear-to-r from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30",
    badge:
      "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800",
  },
  Autre: {
    icon: MoreHorizontal,
    gradient: "from-slate-500 to-gray-500",
    bg: "bg-linear-to-r from-slate-50 to-gray-50 dark:from-slate-950/30 dark:to-gray-950/30",
    badge:
      "bg-slate-100 text-slate-700 dark:bg-slate-900/50 dark:text-slate-300 border-slate-200 dark:border-slate-800",
  },
};

export function ExpenseList({ expenses, onExpenseDelete }) {
  const sortedExpenses = [...expenses].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );

  const getConfig = (category) => {
    return categoryConfig[category] || categoryConfig.Autre;
  };

  if (expenses.length === 0) {
    return (
      <div className="text-muted-foreground py-8 text-center">
        <div className="bg-muted/50 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full">
          <ShoppingCart className="h-8 w-8 opacity-50" />
        </div>
        <p className="font-medium">Aucune dépense pour le moment</p>
        <p className="text-sm">Commencez par ajouter une dépense!</p>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="space-y-3">
        {sortedExpenses.map((expense, index) => {
          const config = getConfig(expense.category);
          const Icon = config.icon;

          return (
            <div
              key={expense.id}
              className={`group relative flex items-center gap-4 rounded-xl border border-transparent p-4 ${config.bg} hover:border-primary/20 transition-all duration-300 hover:shadow-md`}
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              {/* Category Icon */}
              <div
                className={cn("h-12 w-12 shrink-0 rounded-xl bg-linear-to-br", config.gradient, "flex items-center justify-center shadow-lg")}
              >
                <Icon className="h-6 w-6 text-white" />
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-foreground truncate font-semibold">
                      {expense.description || expense.category}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className={`text-xs ${config.badge}`}
                      >
                        {expense.category}
                      </Badge>
                      <span className="text-muted-foreground flex items-center gap-1 text-xs">
                        <Calendar className="h-3 w-3" />
                        {new Date(expense.date).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Amount & Delete */}
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold tabular-nums">
                  -{formatCurrency(expense.amount)}
                </span>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onExpenseDelete(expense.id)}
                      className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 h-9 w-9 opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Supprimer</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>
          );
        })}
      </div>
    </TooltipProvider>
  );
}

export default ExpenseList;
