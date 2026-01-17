import { useState } from "react";
import { IncomeForm } from "@/components/IncomeForm";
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
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import {
  Settings as SettingsIcon,
  Tag,
  Plus,
  X,
  AlertCircle,
  Trash2,
  Sparkles,
  Bot,
  Shield,
  Zap,
  CheckCircle2,
  FolderCog,
  Brain,
  
} from "lucide-react";
import { useBudgetStore } from "@/store/useBudgetStore";
/* Data export/import removed with UI card */

/**
 * Page Paramètres
 * Configuration du revenu et des catégories
 */
export function Settings() {
  const monthlyIncome = useBudgetStore((state) => state.monthlyIncome);
  const categories = useBudgetStore((state) => state.categories);
  const setMonthlyIncome = useBudgetStore((state) => state.setMonthlyIncome);
  const addCategory = useBudgetStore((state) => state.addCategory);
  const removeCategory = useBudgetStore((state) => state.removeCategory);
  const resetAllData = useBudgetStore((state) => state.resetAllData);

  const [newCategory, setNewCategory] = useState("");
  const [categoryError, setCategoryError] = useState(null);

  const handleAddCategory = (e) => {
    e.preventDefault();
    setCategoryError(null);

    const trimmedCategory = newCategory.trim();

    if (!trimmedCategory) {
      setCategoryError("Le nom de la catégorie est requis");
      return;
    }

    if (categories.includes(trimmedCategory)) {
      setCategoryError("Cette catégorie existe déjà");
      return;
    }

    addCategory(trimmedCategory);
    setNewCategory("");
  };

  const handleRemoveCategory = (categoryToRemove) => {
    if (categories.length <= 1) {
      setCategoryError("Vous devez conserver au moins une catégorie");
      return;
    }
    removeCategory(categoryToRemove);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-slate-600 via-slate-700 to-slate-800 p-8 text-white shadow-2xl shadow-slate-500/25">
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

        <div className="relative">
          <div className="mb-4 flex items-center gap-2">
            <Badge className="border-0 bg-white/20 text-white hover:bg-white/30">
              <FolderCog className="mr-1 h-3 w-3" />
              Configuration
            </Badge>
            <Badge className="border-0 bg-white/20 text-white hover:bg-white/30">
              <Shield className="mr-1 h-3 w-3" />
              Sécurisé
            </Badge>
          </div>
          <h1 className="mb-2 flex items-center gap-3 text-4xl font-bold tracking-tight">
            <SettingsIcon className="h-10 w-10" />
            Paramètres
          </h1>
          <p className="max-w-md text-lg text-white/80">
            Configurez votre budget et personnalisez votre expérience
            SmartBudget.
          </p>
        </div>
      </div>

      {/* Main Settings Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <IncomeForm
          currentIncome={monthlyIncome}
          onIncomeUpdate={setMonthlyIncome}
        />

        {/* Categories Card */}
        <Card className="overflow-hidden border-0 shadow-xl shadow-black/5 dark:shadow-black/20">
          <CardHeader className="bg-linear-to-r from-orange-500/5 to-amber-500/5 pb-4">
            <CardTitle className="flex items-center gap-3">
              <div className="rounded-xl bg-linear-to-br from-orange-500 to-amber-600 p-2.5 shadow-lg shadow-orange-500/30">
                <Tag className="h-5 w-5 text-white" />
              </div>
              Catégories de dépenses
            </CardTitle>
            <CardDescription>
              Gérez vos catégories de dépenses personnalisées
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <form onSubmit={handleAddCategory} className="flex gap-2">
              <Input
                placeholder="Nouvelle catégorie..."
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="flex-1 border-orange-200 focus:border-orange-400 focus-visible:ring-orange-400 dark:border-orange-800 dark:focus:border-orange-600"
              />
              <Button
                type="submit"
                className="bg-linear-to-r from-orange-500 to-amber-600 shadow-lg shadow-orange-500/25 hover:from-orange-600 hover:to-amber-700"
              >
                <Plus className="mr-1 h-4 w-4" />
                Ajouter
              </Button>
            </form>

            {categoryError && (
              <Alert
                variant="destructive"
                className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950"
              >
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{categoryError}</AlertDescription>
              </Alert>
            )}

            <Separator />

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
                  <Tag className="h-4 w-4" />
                  Catégories actuelles
                </p>
                <Badge variant="secondary" className="rounded-full">
                  {categories.length} catégories
                </Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Badge
                    key={category}
                    variant="outline"
                    className="flex items-center gap-1.5 border-orange-200 bg-linear-to-r from-orange-50 to-amber-50 px-3 py-1.5 text-sm transition-all duration-200 hover:border-orange-300 dark:border-orange-800 dark:from-orange-950 dark:to-amber-950"
                  >
                    {category}
                    <button
                      onClick={() => handleRemoveCategory(category)}
                      className="ml-1 rounded-full p-0.5 transition-colors hover:bg-red-100 hover:text-red-500 dark:hover:bg-red-900"
                      aria-label={`Supprimer ${category}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Assistant Card */}
      <Card className="overflow-hidden border-0 shadow-xl shadow-black/5 dark:shadow-black/20">
        <CardHeader className="bg-linear-to-r from-violet-500/5 to-purple-500/5 pb-4">
          <CardTitle className="flex items-center gap-3">
            <div className="rounded-xl bg-linear-to-br from-violet-500 to-purple-600 p-2.5 shadow-lg shadow-violet-500/30">
              <Bot className="h-5 w-5 text-white" />
            </div>
            Assistant IA
          </CardTitle>
          <CardDescription>
            Votre assistant financier personnel alimenté par Google Gemini
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="flex flex-col items-start gap-4 rounded-xl border border-violet-200 bg-linear-to-br from-violet-50 to-purple-50 p-5 sm:flex-row sm:items-center dark:border-violet-800 dark:from-violet-950/30 dark:to-purple-950/30">
            <div className="rounded-2xl bg-linear-to-br from-violet-500 to-purple-600 p-4 shadow-xl shadow-violet-500/30">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <p className="text-lg font-semibold">Gemini 1.5 Flash</p>
                <Badge className="border-0 bg-linear-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25">
                  <CheckCircle2 className="mr-1 h-3 w-3" />
                  Activé
                </Badge>
              </div>
              <p className="text-muted-foreground text-sm">
                L&apos;IA analyse vos dépenses et vous donne des conseils
                personnalisés pour mieux gérer votre budget.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Badge variant="outline" className="gap-1 text-xs">
                  <Sparkles className="h-3 w-3" />
                  Conseils personnalisés
                </Badge>
                <Badge variant="outline" className="gap-1 text-xs">
                  <Zap className="h-3 w-3" />
                  Réponses instantanées
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Management removed */}

      {/* Danger Zone */}
      <Card className="overflow-hidden border-0 shadow-xl shadow-red-500/10">
        <CardHeader className="bg-linear-to-r from-red-500/5 to-rose-500/5 pb-4">
          <CardTitle className="flex items-center gap-3 text-red-600 dark:text-red-400">
            <div className="rounded-xl bg-linear-to-br from-red-500 to-rose-600 p-2.5 shadow-lg shadow-red-500/30">
              <Shield className="h-5 w-5 text-white" />
            </div>
            Zone dangereuse
          </CardTitle>
          <CardDescription>
            Actions irréversibles - Procédez avec prudence
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border-2 border-red-200 bg-linear-to-br from-red-50 to-rose-50 p-5 sm:flex-row sm:items-center dark:border-red-900 dark:from-red-950/30 dark:to-rose-950/30">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-red-100 p-2.5 dark:bg-red-900/50">
                <Trash2 className="h-5 w-5 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <p className="font-semibold text-red-700 dark:text-red-300">
                  Réinitialiser toutes les données
                </p>
                <p className="text-muted-foreground text-sm">
                  Supprime toutes vos dépenses et remet les paramètres par
                  défaut
                </p>
              </div>
            </div>
            <Button
              variant="destructive"
              className="shrink-0 bg-linear-to-r from-red-500 to-rose-600 shadow-lg shadow-red-500/25 hover:from-red-600 hover:to-rose-700"
              onClick={() => {
                if (
                  confirm(
                    "Êtes-vous sûr de vouloir supprimer toutes vos données ? Cette action est irréversible.",
                  )
                ) {
                  resetAllData();
                }
              }}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Réinitialiser
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default Settings;
