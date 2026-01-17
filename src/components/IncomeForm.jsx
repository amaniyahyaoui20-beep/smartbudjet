/**
 * IncomeForm Component
 * Allows users to set or update their monthly income
 */
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Wallet, AlertCircle, CheckCircle2, Euro, Save } from "lucide-react";
import { validateIncome } from "@/utils/calculations";

export function IncomeForm({ currentIncome, onIncomeUpdate }) {
  const [income, setIncome] = useState(currentIncome || "");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    const validation = validateIncome(income);
    if (!validation.isValid) {
      setError(validation.error);
      return;
    }

    onIncomeUpdate(Number(income));
    setSuccess(true);

    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <Card className="overflow-hidden border-0 shadow-xl shadow-black/5 dark:shadow-black/20">
      <CardHeader className="bg-linear-to-r from-emerald-500/5 to-teal-500/5 pb-4">
        <CardTitle className="flex items-center gap-3">
          <div className="rounded-xl bg-linear-to-br from-emerald-500 to-teal-600 p-2.5 shadow-lg shadow-emerald-500/30">
            <Wallet className="h-5 w-5 text-white" />
          </div>
          Revenu Mensuel
        </CardTitle>
        <CardDescription>
          Entrez votre revenu mensuel net pour calculer votre budget
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label
              htmlFor="income"
              className="flex items-center gap-2 text-sm font-medium"
            >
              <Euro className="h-4 w-4 text-emerald-500" />
              Montant en euros
            </Label>
            <div className="relative">
              <Input
                id="income"
                type="number"
                placeholder="Ex: 2000"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                min="0"
                step="0.01"
                className="h-12 border-emerald-200 pl-10 text-lg focus:border-emerald-400 focus-visible:ring-emerald-400 dark:border-emerald-800 dark:focus:border-emerald-600"
              />
              <Euro className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-emerald-500" />
            </div>
          </div>

          {error && (
            <Alert
              variant="destructive"
              className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950"
            >
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              <AlertDescription>
                Revenu mis à jour avec succès!
              </AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            className="h-11 w-full bg-linear-to-r from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/25 transition-all duration-200 hover:from-emerald-600 hover:to-teal-700"
          >
            <Save className="mr-2 h-4 w-4" />
            Enregistrer le revenu
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default IncomeForm;
