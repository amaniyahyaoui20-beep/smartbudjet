import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import {
  Home,
  Receipt,
  BarChart3,
  Settings as SettingsIcon,
  Menu,
  X,
  Wallet,
  Calendar,
  Loader2,
  Sparkles,
  Bot,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";

import Dashboard from "@/pages/Dashboard";
import AddExpense from "@/pages/AddExpense";
import Statistics from "@/pages/Statistics";
import History from "@/pages/History";
import Advice from "@/pages/Advice";
import Settings from "@/pages/Settings";

import { useBudgetStore } from "@/store/useBudgetStore";

import "./App.css";
import { cn } from "@/lib/utils";

/**
 * SmartBudget - Composant principal de l'application
 * Utilise Zustand pour la gestion d'état globale
 */
function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);

  const isHydrated = useBudgetStore((state) => state.isHydrated);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setReady(true);
    }, 100);
    return () => clearTimeout(timeout);
  }, []);

  const navItems = [
    {
      to: "/",
      icon: Home,
      label: "Tableau de bord",
      gradient: "from-blue-500 to-indigo-600",
    },
    {
      to: "/add-expense",
      icon: Receipt,
      label: "Dépenses",
      gradient: "from-rose-500 to-pink-600",
    },
    {
      to: "/history",
      icon: Calendar,
      label: "Historique",
      gradient: "from-amber-500 to-orange-600",
    },
    {
      to: "/statistics",
      icon: BarChart3,
      label: "Statistiques",
      gradient: "from-indigo-500 to-purple-600",
    },
    {
      to: "/advice",
      icon: Bot,
      label: "Assistant IA",
      gradient: "from-violet-500 to-purple-600",
      badge: "IA",
    },
    {
      to: "/settings",
      icon: SettingsIcon,
      label: "Paramètres",
      gradient: "from-slate-500 to-slate-700",
    },
  ];

  if (!isHydrated && !ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
        <div className="space-y-6 text-center">
          <div className="relative">
            <div className="absolute inset-0 animate-pulse rounded-full bg-linear-to-r from-emerald-500 to-teal-600 opacity-30 blur-2xl" />
            <div className="relative rounded-2xl bg-linear-to-br from-emerald-500 to-teal-600 p-5 shadow-2xl shadow-emerald-500/30">
              <Wallet className="h-12 w-12 text-white" />
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">SmartBudget</h2>
            <p className="text-muted-foreground flex items-center justify-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              Chargement des données...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ThemeProvider defaultTheme="system" storageKey="smartbudget-theme">
      <Router>
        <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
          <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/80 backdrop-blur-xl dark:border-slate-800/50 dark:bg-slate-950/80">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
              <NavLink
                to="/"
                className="group flex items-center gap-3 text-xl font-bold"
              >
                <div className="relative">
                  <div className="absolute inset-0 rounded-xl bg-linear-to-r from-emerald-500 to-teal-600 opacity-40 blur-lg transition-opacity group-hover:opacity-60" />
                  <div className="relative rounded-xl bg-linear-to-br from-emerald-500 to-teal-600 p-2 shadow-lg shadow-emerald-500/30">
                    <Wallet className="h-5 w-5 text-white" />
                  </div>
                </div>
                <span className="bg-linear-to-r from-emerald-600 to-teal-600 bg-clip-text font-extrabold text-transparent">
                  SmartBudget
                </span>
              </NavLink>

              <nav className="hidden items-center gap-1 md:flex">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                    ${
                      isActive
                        ? cn("bg-linear-to-r", item.gradient, "text-white shadow-lg")
                        : "hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`
                    }
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                    {item.badge && (
                      <Badge className="ml-1 h-4 border-0 bg-white/20 px-1 text-[10px] hover:bg-white/30">
                        <Sparkles className="mr-0.5 h-2 w-2" />
                        {item.badge}
                      </Badge>
                    )}
                  </NavLink>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <ThemeToggle />
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-xl hover:bg-slate-100 md:hidden dark:hover:bg-slate-800"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </Button>
              </div>
            </div>

            {mobileMenuOpen && (
              <nav className="border-t border-slate-200/50 bg-white/95 p-4 backdrop-blur-xl md:hidden dark:border-slate-800/50 dark:bg-slate-950/95">
                <div className="flex flex-col gap-2">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200
                      ${
                        isActive
                          ? cn("bg-linear-to-r", item.gradient, "text-white shadow-lg")
                          : "hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`
                      }
                    >
                      <item.icon className="h-5 w-5" />
                      {item.label}
                      {item.badge && (
                        <Badge className="ml-1 h-5 border-0 bg-white/20 px-1.5 text-[10px] hover:bg-white/30">
                          <Sparkles className="mr-0.5 h-2.5 w-2.5" />
                          {item.badge}
                        </Badge>
                      )}
                    </NavLink>
                  ))}
                </div>
              </nav>
            )}
          </header>

          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/add-expense" element={<AddExpense />} />
              <Route path="/statistics" element={<Statistics />} />
              <Route path="/history" element={<History />} />
              <Route path="/advice" element={<Advice />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>

          <footer className="border-t border-slate-200/50 bg-white/50 py-8 backdrop-blur-sm dark:border-slate-800/50 dark:bg-slate-950/50">
            <div className="container mx-auto px-4 text-center">
              <div className="mb-2 flex items-center justify-center gap-2">
                <div className="rounded-lg bg-linear-to-br from-emerald-500 to-teal-600 p-1.5 shadow-md shadow-emerald-500/20">
                  <Wallet className="h-4 w-4 text-white" />
                </div>
                <span className="bg-linear-to-r from-emerald-600 to-teal-600 bg-clip-text font-semibold text-transparent">
                  SmartBudget
                </span>
              </div>
              <p className="text-muted-foreground text-sm">
                © 2026 - Gérez votre budget intelligemment avec l&apos;IA
              </p>
            </div>
          </footer>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
