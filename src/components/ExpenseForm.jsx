/**
 * ExpenseForm Component
 * Beautiful form for adding new expenses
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Receipt,
  Plus,
  Euro,
  Tag,
  Calendar,
  Sparkles,
  Utensils,
  Car,
  Home,
  Gamepad2,
  Heart,
  ShoppingBag,
  FileText,
  MoreHorizontal,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import { validateExpense, generateId } from "@/utils/calculations";

const categoryIcons = {
  Alimentation: Utensils,
  Transport: Car,
  Loyer: Home,
  Divertissement: Gamepad2,
  Santé: Heart,
  Shopping: ShoppingBag,
  Factures: FileText,
  Autre: MoreHorizontal,
};

export function ExpenseForm({ categories, onExpenseAdd }) {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validation = validateExpense(amount, category);
    if (!validation.isValid) {
      toast.error("Erreur de validation", {
        description: validation.error,
      });
      return;
    }

    setIsSubmitting(true);

    const newExpense = {
      id: generateId(),
      amount: Number(amount),
      description: description.trim() || category,
      category,
      date,
    };

    await onExpenseAdd(newExpense);

    setAmount("");
    setDescription("");
    setCategory("");
    setDate(new Date().toISOString().split("T")[0]);
    setIsSubmitting(false);

    toast.success("Dépense ajoutée!", {
      description: `${newExpense.description} - ${Number(amount).toFixed(2)} €`,
      icon: <Check className="h-4 w-4" />,
    });
  };

  return (
    <Card className="overflow-hidden border-0 shadow-xl shadow-black/5 dark:shadow-black/20">
      <CardHeader className="from-primary/5 via-primary/10 border-b bg-linear-to-br to-transparent">
        <div className="flex items-center gap-3">
          <div className="from-primary to-primary/80 shadow-primary/30 rounded-xl bg-linear-to-br p-2.5 shadow-lg">
            <Receipt className="h-5 w-5 text-white" />
          </div>
          <div>
            <CardTitle className="text-xl">Nouvelle dépense</CardTitle>
            <CardDescription>Enregistrez une nouvelle dépense</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Amount Input */}
          <div className="space-y-2">
            <Label
              htmlFor="amount"
              className="flex items-center gap-2 text-sm font-medium"
            >
              <Euro className="text-muted-foreground h-4 w-4" />
              Montant
            </Label>
            <div className="relative">
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="0.01"
                step="0.01"
                className="h-14 [appearance:textfield] pr-12 pl-4 text-2xl font-bold [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              <span className="text-muted-foreground absolute top-1/2 right-4 -translate-y-1/2 text-xl font-semibold">
                €
              </span>
            </div>
          </div>

          {/* Description Input */}
          <div className="space-y-2">
            <Label
              htmlFor="description"
              className="flex items-center gap-2 text-sm font-medium"
            >
              <Sparkles className="text-muted-foreground h-4 w-4" />
              Description (optionnel)
            </Label>
            <Input
              id="description"
              type="text"
              placeholder="Ex: Courses supermarché"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="h-11"
            />
          </div>

          <Separator />

          {/* Category Select */}
          <div className="space-y-2">
            <Label
              htmlFor="category"
              className="flex items-center gap-2 text-sm font-medium"
            >
              <Tag className="text-muted-foreground h-4 w-4" />
              Catégorie
            </Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Sélectionnez une catégorie" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => {
                  const Icon = categoryIcons[cat] || MoreHorizontal;
                  return (
                    <SelectItem key={cat} value={cat}>
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4" />
                        {cat}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          {/* Date Input */}
          <div className="space-y-2">
            <Label
              htmlFor="date"
              className="flex items-center gap-2 text-sm font-medium"
            >
              <Calendar className="text-muted-foreground h-4 w-4" />
              Date
            </Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-11"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            size="lg"
            className="shadow-primary/30 hover:shadow-primary/40 h-12 w-full text-base font-semibold shadow-lg transition-all hover:shadow-xl"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Ajout en cours...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Ajouter la dépense
              </span>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default ExpenseForm;
