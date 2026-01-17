import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calendar,
  Search,
  Filter,
  Trash2,
  TrendingDown,
  TrendingUp,
  ArrowUpDown,
  BarChart3,
  PieChart,
  History as HistoryIcon,
  Clock,
} from "lucide-react";
import { useBudgetStore } from "@/store/useBudgetStore";
import { expensesDB } from "@/lib/database";

/**
 * Page Historique
 * Liste complète et filtrable des dépenses avec statistiques
 */
export function History() {
  const expenses = useBudgetStore((state) => state.expenses);
  const categories = useBudgetStore((state) => state.categories);
  const monthlyIncome = useBudgetStore((state) => state.monthlyIncome);
  const deleteExpense = useBudgetStore((state) => state.deleteExpense);

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [dateFilter, setDateFilter] = useState("all");
  const [categoryStats, setCategoryStats] = useState([]);
  const [monthlyStats, setMonthlyStats] = useState([]);
  const [activeTab, setActiveTab] = useState("list");
  const [visibleCount, setVisibleCount] = useState(10);

  useEffect(() => {
    const loadStats = async () => {
      const [catStats, monthStats] = await Promise.all([
        expensesDB.getStatsByCategory(),
        expensesDB.getStatsByMonth(),
      ]);
      setCategoryStats(catStats);
      setMonthlyStats(monthStats);
    };
    loadStats();
  }, [expenses]);

  const getFilteredExpenses = () => {
    let result = [...expenses];

    if (dateFilter !== "all") {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

      result = result.filter((expense) => {
        const expenseDate = new Date(expense.date);
        if (dateFilter === "today") {
          return expenseDate >= today;
        }
        if (dateFilter === "week") {
          const weekAgo = new Date(today);
          weekAgo.setDate(weekAgo.getDate() - 7);
          return expenseDate >= weekAgo;
        }
        if (dateFilter === "month") {
          const monthAgo = new Date(today);
          monthAgo.setMonth(monthAgo.getMonth() - 1);
          return expenseDate >= monthAgo;
        }
        if (dateFilter === "year") {
          const yearAgo = new Date(today);
          yearAgo.setFullYear(yearAgo.getFullYear() - 1);
          return expenseDate >= yearAgo;
        }
        return true;
      });
    }

    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      result = result.filter(
        (expense) =>
          expense.description?.toLowerCase().includes(search) ||
          expense.category.toLowerCase().includes(search),
      );
    }

    if (categoryFilter !== "all") {
      result = result.filter((expense) => expense.category === categoryFilter);
    }

    result.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      if (sortOrder === "newest") return dateB - dateA;
      if (sortOrder === "oldest") return dateA - dateB;
      if (sortOrder === "highest") return b.amount - a.amount;
      if (sortOrder === "lowest") return a.amount - b.amount;
      return 0;
    });

    return result;
  };

  const filteredExpenses = getFilteredExpenses();

  const totalFiltered = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const groupByMonth = (expensesList) => {
    const groups = {};
    expensesList.forEach((expense) => {
      const date = new Date(expense.date);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      const label = date.toLocaleDateString("fr-FR", {
        month: "long",
        year: "numeric",
      });
      if (!groups[key]) {
        groups[key] = { label, expenses: [], total: 0 };
      }
      groups[key].expenses.push(expense);
      groups[key].total += expense.amount;
    });
    return Object.entries(groups).sort(([a], [b]) => b.localeCompare(a));
  };

  const groupedByMonth = groupByMonth(filteredExpenses);
  const visibleExpenses = filteredExpenses.slice(0, visibleCount);
  const groupedByMonthVisible = groupByMonth(visibleExpenses);

  const averageExpense =
    filteredExpenses.length > 0 ? totalFiltered / filteredExpenses.length : 0;

  const biggestExpense =
    filteredExpenses.length > 0
      ? Math.max(...filteredExpenses.map((e) => e.amount))
      : 0;

  const topCategory =
    categoryStats.length > 0
      ? categoryStats.reduce((a, b) => (a.total > b.total ? a : b))
      : null;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-amber-500 via-orange-500 to-red-500 p-8 text-white shadow-2xl shadow-orange-500/25">
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

        <div className="relative">
          <div className="mb-4 flex items-center gap-2">
            <Badge className="border-0 bg-white/20 text-white hover:bg-white/30">
              <HistoryIcon className="mr-1 h-3 w-3" />
              Historique
            </Badge>
            <Badge className="border-0 bg-white/20 text-white hover:bg-white/30">
              <Clock className="mr-1 h-3 w-3" />
              {expenses.length} transactions
            </Badge>
          </div>
          <h1 className="mb-2 text-4xl font-bold tracking-tight">
            Historique complet
          </h1>
          <p className="max-w-md text-lg text-white/80">
            Consultez, filtrez et analysez toutes vos dépenses.
          </p>
        </div>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-6"
      >
        <TabsList className="bg-muted/50 grid h-12 w-full grid-cols-3 p-1">
          <TabsTrigger
            value="list"
            className="data-[state=active]:bg-background flex items-center gap-2 data-[state=active]:shadow-sm"
          >
            <Calendar className="h-4 w-4" />
            Liste
          </TabsTrigger>
          <TabsTrigger
            value="categories"
            className="data-[state=active]:bg-background flex items-center gap-2 data-[state=active]:shadow-sm"
          >
            <PieChart className="h-4 w-4" />
            Catégories
          </TabsTrigger>
          <TabsTrigger
            value="monthly"
            className="data-[state=active]:bg-background flex items-center gap-2 data-[state=active]:shadow-sm"
          >
            <BarChart3 className="h-4 w-4" />
            Mensuel
          </TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-muted/30 border-b">
              <div className="flex items-center gap-3">
                <div className="from-primary to-primary/80 shadow-primary/30 rounded-xl bg-linear-to-br p-2.5 shadow-lg">
                  <Filter className="h-5 w-5 text-white" />
                </div>
                <CardTitle>Filtres</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div className="relative flex-1">
                    <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                    <Input
                      placeholder="Rechercher une dépense..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <Select
                    value={categoryFilter}
                    onValueChange={setCategoryFilter}
                  >
                    <SelectTrigger className="w-full sm:w-[180px]">
                      <SelectValue placeholder="Catégorie" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes catégories</SelectItem>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Select value={dateFilter} onValueChange={setDateFilter}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                      <Calendar className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Période" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes périodes</SelectItem>
                      <SelectItem value="today">Aujourd&apos;hui</SelectItem>
                      <SelectItem value="week">7 derniers jours</SelectItem>
                      <SelectItem value="month">30 derniers jours</SelectItem>
                      <SelectItem value="year">Cette année</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={sortOrder} onValueChange={setSortOrder}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                      <ArrowUpDown className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Trier par" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Plus récent</SelectItem>
                      <SelectItem value="oldest">Plus ancien</SelectItem>
                      <SelectItem value="highest">Montant ↓</SelectItem>
                      <SelectItem value="lowest">Montant ↑</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-muted-foreground text-sm">Total filtré</p>
                  <p className="text-2xl font-bold text-red-500">
                    {totalFiltered.toFixed(2)} €
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-muted-foreground text-sm">Dépenses</p>
                  <p className="text-2xl font-bold">
                    {filteredExpenses.length}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-muted-foreground text-sm">Moyenne</p>
                  <p className="text-2xl font-bold text-orange-500">
                    {averageExpense.toFixed(2)} €
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-muted-foreground text-sm">Max</p>
                  <p className="text-2xl font-bold text-purple-500">
                    {biggestExpense.toFixed(2)} €
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

              {filteredExpenses.length === 0 ? (
            <Card>
              <CardContent className="text-muted-foreground py-12 text-center">
                <TrendingDown className="mx-auto mb-4 h-12 w-12 opacity-50" />
                <p className="text-lg font-medium">Aucune dépense trouvée</p>
                <p className="text-sm">
                  {searchTerm ||
                  categoryFilter !== "all" ||
                  dateFilter !== "all"
                    ? "Essayez de modifier vos filtres"
                    : "Commencez par ajouter une dépense"}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {groupedByMonthVisible.map(([key, group]) => (
                <Card key={key}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="capitalize">
                        {group.label}
                      </CardTitle>
                      <Badge variant="secondary" className="px-3 text-base">
                        {group.total.toFixed(2)} €
                      </Badge>
                    </div>
                    <CardDescription>
                      {group.expenses.length} dépense
                      {group.expenses.length > 1 ? "s" : ""}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {group.expenses.map((expense) => (
                        <div
                          key={expense.id}
                          className="bg-muted/50 hover:bg-muted flex items-center justify-between rounded-lg p-3 transition-colors"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-medium">
                              {expense.description}
                            </p>
                            <div className="text-muted-foreground flex items-center gap-2 text-sm">
                              <Badge variant="outline" className="text-xs">
                                {expense.category}
                              </Badge>
                              <span>{formatDate(expense.date)}</span>
                            </div>
                          </div>
                          <div className="ml-4 flex items-center gap-3">
                            <span className="font-bold text-red-500">
                              -{expense.amount.toFixed(2)} €
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-muted-foreground hover:text-destructive h-8 w-8"
                              onClick={() => deleteExpense(expense.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {filteredExpenses.length > visibleCount && (
            <div className="pt-4 text-center">
              <Button
                onClick={() => setVisibleCount((v) => v + 10)}
                variant="outline"
              >
                Afficher 10 de plus
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Répartition par catégorie
              </CardTitle>
              <CardDescription>
                Analyse de vos dépenses par catégorie depuis le début
              </CardDescription>
            </CardHeader>
            <CardContent>
              {categoryStats.length === 0 ? (
                <p className="text-muted-foreground py-8 text-center">
                  Aucune donnée disponible
                </p>
              ) : (
                <div className="space-y-4">
                  {categoryStats
                    .sort((a, b) => b.total - a.total)
                    .map((stat) => {
                      const totalAll = categoryStats.reduce(
                        (s, c) => s + c.total,
                        0,
                      );
                      const percentage =
                        totalAll > 0 ? (stat.total / totalAll) * 100 : 0;
                      return (
                        <div key={stat.category} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{stat.category}</span>
                            <div className="text-right">
                              <span className="font-bold">
                                {stat.total.toFixed(2)} €
                              </span>
                              <span className="text-muted-foreground ml-2">
                                ({stat.count} dépense{stat.count > 1 ? "s" : ""}
                                )
                              </span>
                            </div>
                          </div>
                          <div className="bg-muted h-3 overflow-hidden rounded-full">
                            <div
                              className="bg-primary h-full transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <p className="text-muted-foreground text-xs">
                            {percentage.toFixed(1)}% du total • Moyenne:{" "}
                            {stat.average.toFixed(2)} €
                          </p>
                        </div>
                      );
                    })}
                </div>
              )}
            </CardContent>
          </Card>

          {topCategory && (
            <Card className="border-primary/50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 rounded-full p-3">
                    <TrendingUp className="text-primary h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">
                      Catégorie la plus dépensière
                    </p>
                    <p className="text-xl font-bold">{topCategory.category}</p>
                    <p className="text-muted-foreground text-sm">
                      {topCategory.total.toFixed(2)} € en {topCategory.count}{" "}
                      dépense
                      {topCategory.count > 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="monthly" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Évolution mensuelle
              </CardTitle>
              <CardDescription>
                Visualisez vos dépenses mois par mois
              </CardDescription>
            </CardHeader>
            <CardContent>
              {monthlyStats.length === 0 ? (
                <p className="text-muted-foreground py-8 text-center">
                  Aucune donnée disponible
                </p>
              ) : (
                <div className="space-y-4">
                  {monthlyStats.slice(0, 12).map((stat) => {
                    const maxTotal = Math.max(
                      ...monthlyStats.map((s) => s.total),
                    );
                    const percentage =
                      maxTotal > 0 ? (stat.total / maxTotal) * 100 : 0;
                    const savingsRate =
                      monthlyIncome > 0
                        ? ((monthlyIncome - stat.total) / monthlyIncome) * 100
                        : 0;
                    return (
                      <div key={stat.month} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium capitalize">
                            {new Date(stat.month + "-01").toLocaleDateString(
                              "fr-FR",
                              {
                                month: "long",
                                year: "numeric",
                              },
                            )}
                          </span>
                          <div className="text-right">
                            <span className="font-bold">
                              {stat.total.toFixed(2)} €
                            </span>
                            <span className="text-muted-foreground ml-2">
                              ({stat.count} dépense{stat.count > 1 ? "s" : ""})
                            </span>
                          </div>
                        </div>
                        <div className="bg-muted h-3 overflow-hidden rounded-full">
                          <div
                            className="bg-chart-2 h-full transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <div className="text-muted-foreground flex justify-between text-xs">
                          <span>
                            Moyenne: {stat.average.toFixed(2)} €/dépense
                          </span>
                          {monthlyIncome > 0 && (
                            <span
                              className={
                                savingsRate >= 0
                                  ? "text-green-500"
                                  : "text-red-500"
                              }
                            >
                              {savingsRate >= 0 ? "Épargne" : "Dépassement"}:{" "}
                              {Math.abs(savingsRate).toFixed(1)}%
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-muted-foreground text-sm">
                    Total historique
                  </p>
                  <p className="text-3xl font-bold text-red-500">
                    {expenses.reduce((s, e) => s + e.amount, 0).toFixed(2)} €
                  </p>
                  <p className="text-muted-foreground mt-1 text-xs">
                    sur {expenses.length} dépenses
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-muted-foreground text-sm">
                    Moyenne mensuelle
                  </p>
                  <p className="text-3xl font-bold text-orange-500">
                    {monthlyStats.length > 0
                      ? (
                          monthlyStats.reduce((s, m) => s + m.total, 0) /
                          monthlyStats.length
                        ).toFixed(2)
                      : "0.00"}{" "}
                    €
                  </p>
                  <p className="text-muted-foreground mt-1 text-xs">
                    sur {monthlyStats.length} mois
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default History;
