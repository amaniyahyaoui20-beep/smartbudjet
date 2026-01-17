import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  initializeDatabase,
  settingsDB,
  categoriesDB,
  expensesDB,
  chatDB,
  resetDatabase,
} from "@/lib/database";

const DEFAULT_CATEGORIES = [
  "Alimentation",
  "Transport",
  "Loyer",
  "Divertissement",
  "Santé",
  "Shopping",
  "Factures",
  "Autre",
];

/**
 * Store Zustand pour la gestion du budget
 * Synchronisation avec IndexedDB via Dexie
 */
export const useBudgetStore = create(
  persist(
    (set, get) => ({
      monthlyIncome: 0,
      expenses: [],
      categories: DEFAULT_CATEGORIES,
      chatMessages: [],
      isHydrated: false,
      isDbReady: false,

      setHydrated: (state) => set({ isHydrated: state }),

      initFromDatabase: async () => {
        try {
          await initializeDatabase();

          const [income, categoriesData, expensesData, chatData] =
            await Promise.all([
              settingsDB.get("monthlyIncome"),
              categoriesDB.getAll(),
              expensesDB.getAll(),
              chatDB.getAll(),
            ]);

          set({
            monthlyIncome: income || 0,
            categories:
              categoriesData.length > 0
                ? categoriesData.map((c) => c.name)
                : DEFAULT_CATEGORIES,
            expenses: expensesData,
            chatMessages: chatData,
            isDbReady: true,
          });
        } catch (error) {
          console.error("Database init error:", error);
          set({ isDbReady: true });
        }
      },

      setMonthlyIncome: async (income) => {
        set({ monthlyIncome: income });
        await settingsDB.set("monthlyIncome", income);
      },

      addExpense: async (expense) => {
        const newExpense = await expensesDB.add({
          ...expense,
          date: expense.date || new Date().toISOString(),
        });
        set((state) => ({
          expenses: [newExpense, ...state.expenses],
        }));
        return newExpense;
      },

      deleteExpense: async (expenseId) => {
        await expensesDB.remove(expenseId);
        set((state) => ({
          expenses: state.expenses.filter((e) => e.id !== expenseId),
        }));
      },

      setCategories: (categories) => set({ categories }),

      addCategory: async (categoryName) => {
        const existing = await categoriesDB.getByName(categoryName);
        if (existing) return;

        await categoriesDB.add(categoryName);
        set((state) => ({
          categories: [...state.categories, categoryName],
        }));
      },

      removeCategory: async (categoryName) => {
        const category = await categoriesDB.getByName(categoryName);
        if (category) {
          await categoriesDB.remove(category.id);
        }
        set((state) => ({
          categories: state.categories.filter((c) => c !== categoryName),
        }));
      },

      addChatMessage: async (message) => {
        const newMessage = await chatDB.add({
          ...message,
          timestamp: message.timestamp || new Date().toISOString(),
        });
        set((state) => ({
          chatMessages: [...state.chatMessages, newMessage],
        }));
        return newMessage;
      },

      clearChatMessages: async () => {
        await chatDB.clear();
        set({ chatMessages: [] });
      },

      resetAllData: async () => {
        await resetDatabase();
        set({
          monthlyIncome: 0,
          expenses: [],
          categories: DEFAULT_CATEGORIES,
          chatMessages: [],
        });
      },

      getTotalExpenses: () => {
        const { expenses } = get();
        return expenses.reduce((sum, e) => sum + e.amount, 0);
      },

      getRemainingBalance: () => {
        const { monthlyIncome } = get();
        const totalExpenses = get().getTotalExpenses();
        return monthlyIncome - totalExpenses;
      },

      getExpensesByCategory: () => {
        const { expenses, categories } = get();
        return categories.map((category) => {
          const categoryExpenses = expenses.filter(
            (e) => e.category === category,
          );
          const total = categoryExpenses.reduce((sum, e) => sum + e.amount, 0);
          return {
            name: category,
            value: total,
            count: categoryExpenses.length,
          };
        });
      },

      getExpensesByDate: () => {
        const { expenses } = get();
        const grouped = {};
        expenses.forEach((expense) => {
          const date = expense.date.split("T")[0];
          if (!grouped[date]) {
            grouped[date] = { date, total: 0, count: 0 };
          }
          grouped[date].total += expense.amount;
          grouped[date].count += 1;
        });
        return Object.values(grouped).sort(
          (a, b) => new Date(b.date) - new Date(a.date),
        );
      },

      getExpensesByMonth: () => {
        const { expenses } = get();
        const grouped = {};
        expenses.forEach((expense) => {
          const date = new Date(expense.date);
          const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
          if (!grouped[key]) {
            grouped[key] = {
              month: key,
              label: date.toLocaleDateString("fr-FR", {
                month: "long",
                year: "numeric",
              }),
              total: 0,
              count: 0,
              expenses: [],
            };
          }
          grouped[key].total += expense.amount;
          grouped[key].count += 1;
          grouped[key].expenses.push(expense);
        });
        return Object.values(grouped).sort((a, b) =>
          b.month.localeCompare(a.month),
        );
      },

      getExpensesByYear: () => {
        const { expenses } = get();
        const grouped = {};
        expenses.forEach((expense) => {
          const year = new Date(expense.date).getFullYear().toString();
          if (!grouped[year]) {
            grouped[year] = { year, total: 0, count: 0 };
          }
          grouped[year].total += expense.amount;
          grouped[year].count += 1;
        });
        return Object.values(grouped).sort((a, b) =>
          b.year.localeCompare(a.year),
        );
      },
    }),
    {
      name: "smartbudget-storage",
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.error("Hydration error:", error);
        }
        if (state) {
          state.setHydrated(true);
          state.initFromDatabase();
        }
      },
      partialize: (state) => ({
        monthlyIncome: state.monthlyIncome,
        categories: state.categories,
      }),
    },
  ),
);

useBudgetStore.persist.onFinishHydration(() => {
  useBudgetStore.getState().setHydrated(true);
  useBudgetStore.getState().initFromDatabase();
});

export default useBudgetStore;
