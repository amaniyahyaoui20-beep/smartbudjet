import Dexie from "dexie";

/**
 * SmartBudget Database
 * Local IndexedDB database for persistent storage
 */
export const db = new Dexie("SmartBudgetDB");

db.version(1).stores({
  settings: "key",
  categories: "++id, name, createdAt",
  expenses: "++id, category, amount, date, description, createdAt",
  chatMessages: "++id, role, timestamp",
});

/**
 * Initialize database with default data if empty
 */
export async function initializeDatabase() {
  const settingsCount = await db.settings.count();

  if (settingsCount === 0) {
    await db.settings.bulkAdd([
      { key: "monthlyIncome", value: 2500 },
      { key: "theme", value: "system" },
    ]);
  }

  const categoriesCount = await db.categories.count();

  if (categoriesCount === 0) {
    const defaultCategories = [
      "Alimentation",
      "Transport",
      "Loyer",
      "Divertissement",
      "Santé",
      "Shopping",
      "Factures",
      "Autre",
    ];

    await db.categories.bulkAdd(
      defaultCategories.map((name) => ({
        name,
        createdAt: new Date().toISOString(),
      })),
    );
  }

  // Add mock expenses if database is empty
  const expensesCount = await db.expenses.count();
  if (expensesCount === 0) {
    await seedMockExpenses();
  }
}

/**
 * Generate mock expenses data for demo purposes
 */
async function seedMockExpenses() {
  const mockExpenses = [
    // Janvier 2026
    {
      category: "Loyer",
      amount: 850,
      date: "2026-01-01",
      description: "Loyer mensuel janvier",
    },
    {
      category: "Alimentation",
      amount: 45.5,
      date: "2026-01-02",
      description: "Courses Carrefour",
    },
    {
      category: "Transport",
      amount: 75,
      date: "2026-01-02",
      description: "Pass Navigo mensuel",
    },
    {
      category: "Factures",
      amount: 65.9,
      date: "2026-01-03",
      description: "Électricité EDF",
    },
    {
      category: "Factures",
      amount: 29.99,
      date: "2026-01-03",
      description: "Internet Orange",
    },
    {
      category: "Alimentation",
      amount: 12.8,
      date: "2026-01-04",
      description: "Boulangerie",
    },
    {
      category: "Divertissement",
      amount: 13.99,
      date: "2026-01-05",
      description: "Netflix",
    },
    {
      category: "Alimentation",
      amount: 67.3,
      date: "2026-01-06",
      description: "Courses Leclerc",
    },
    {
      category: "Santé",
      amount: 25,
      date: "2026-01-07",
      description: "Pharmacie - médicaments",
    },
    {
      category: "Shopping",
      amount: 49.99,
      date: "2026-01-08",
      description: "Vêtements H&M",
    },
    {
      category: "Divertissement",
      amount: 35,
      date: "2026-01-09",
      description: "Restaurant avec amis",
    },
    {
      category: "Transport",
      amount: 45,
      date: "2026-01-10",
      description: "Essence",
    },
    {
      category: "Alimentation",
      amount: 23.4,
      date: "2026-01-11",
      description: "Marché fruits & légumes",
    },
    {
      category: "Factures",
      amount: 19.99,
      date: "2026-01-12",
      description: "Spotify Premium",
    },
    {
      category: "Alimentation",
      amount: 55.6,
      date: "2026-01-13",
      description: "Courses Monoprix",
    },
    {
      category: "Divertissement",
      amount: 22.5,
      date: "2026-01-14",
      description: "Cinéma UGC",
    },
    {
      category: "Shopping",
      amount: 89.99,
      date: "2026-01-15",
      description: "Amazon - accessoires",
    },
    {
      category: "Alimentation",
      amount: 18.9,
      date: "2026-01-16",
      description: "Café et déjeuner",
    },

    // Décembre 2025
    {
      category: "Loyer",
      amount: 850,
      date: "2025-12-01",
      description: "Loyer mensuel décembre",
    },
    {
      category: "Alimentation",
      amount: 125.6,
      date: "2025-12-05",
      description: "Courses de Noël",
    },
    {
      category: "Shopping",
      amount: 150,
      date: "2025-12-10",
      description: "Cadeaux de Noël",
    },
    {
      category: "Transport",
      amount: 75,
      date: "2025-12-01",
      description: "Pass Navigo mensuel",
    },
    {
      category: "Divertissement",
      amount: 85,
      date: "2025-12-24",
      description: "Réveillon restaurant",
    },
    {
      category: "Factures",
      amount: 85.5,
      date: "2025-12-15",
      description: "Électricité décembre",
    },
    {
      category: "Alimentation",
      amount: 78.3,
      date: "2025-12-20",
      description: "Courses semaine",
    },
    {
      category: "Divertissement",
      amount: 45,
      date: "2025-12-31",
      description: "Nouvel an soirée",
    },
    {
      category: "Santé",
      amount: 35,
      date: "2025-12-22",
      description: "Consultation médecin",
    },

    // Novembre 2025
    {
      category: "Loyer",
      amount: 850,
      date: "2025-11-01",
      description: "Loyer mensuel novembre",
    },
    {
      category: "Transport",
      amount: 75,
      date: "2025-11-01",
      description: "Pass Navigo mensuel",
    },
    {
      category: "Alimentation",
      amount: 210.4,
      date: "2025-11-10",
      description: "Courses du mois",
    },
    {
      category: "Factures",
      amount: 55.2,
      date: "2025-11-15",
      description: "Électricité novembre",
    },
    {
      category: "Shopping",
      amount: 120,
      date: "2025-11-25",
      description: "Black Friday achats",
    },
    {
      category: "Divertissement",
      amount: 40,
      date: "2025-11-20",
      description: "Bowling soirée",
    },
    {
      category: "Santé",
      amount: 80,
      date: "2025-11-18",
      description: "Dentiste contrôle",
    },

    // Octobre 2025
    {
      category: "Loyer",
      amount: 850,
      date: "2025-10-01",
      description: "Loyer mensuel octobre",
    },
    {
      category: "Transport",
      amount: 75,
      date: "2025-10-01",
      description: "Pass Navigo mensuel",
    },
    {
      category: "Alimentation",
      amount: 185.9,
      date: "2025-10-08",
      description: "Courses supermarché",
    },
    {
      category: "Divertissement",
      amount: 55,
      date: "2025-10-15",
      description: "Concert",
    },
    {
      category: "Factures",
      amount: 45.8,
      date: "2025-10-12",
      description: "Électricité octobre",
    },
    {
      category: "Shopping",
      amount: 65,
      date: "2025-10-22",
      description: "Décoration maison",
    },

    // Septembre 2025
    {
      category: "Loyer",
      amount: 850,
      date: "2025-09-01",
      description: "Loyer mensuel septembre",
    },
    {
      category: "Transport",
      amount: 75,
      date: "2025-09-01",
      description: "Pass Navigo mensuel",
    },
    {
      category: "Alimentation",
      amount: 195.2,
      date: "2025-09-12",
      description: "Courses rentrée",
    },
    {
      category: "Shopping",
      amount: 200,
      date: "2025-09-05",
      description: "Fournitures rentrée",
    },
    {
      category: "Factures",
      amount: 42.5,
      date: "2025-09-10",
      description: "Électricité septembre",
    },
    {
      category: "Divertissement",
      amount: 28,
      date: "2025-09-20",
      description: "Musée expo",
    },
  ];

  await db.expenses.bulkAdd(
    mockExpenses.map((expense) => ({
      ...expense,
      date: new Date(expense.date).toISOString(),
      createdAt: new Date().toISOString(),
    })),
  );
}

/**
 * Settings operations
 */
export const settingsDB = {
  async get(key) {
    const setting = await db.settings.get(key);
    return setting?.value;
  },

  async set(key, value) {
    await db.settings.put({ key, value });
  },
};

/**
 * Categories operations
 */
export const categoriesDB = {
  async getAll() {
    return db.categories.orderBy("name").toArray();
  },

  async add(name) {
    const id = await db.categories.add({
      name,
      createdAt: new Date().toISOString(),
    });
    return db.categories.get(id);
  },

  async remove(id) {
    await db.categories.delete(id);
  },

  async getByName(name) {
    return db.categories.where("name").equals(name).first();
  },
};

/**
 * Expenses operations
 */
export const expensesDB = {
  async getAll() {
    return db.expenses.orderBy("date").reverse().toArray();
  },

  async add(expense) {
    const id = await db.expenses.add({
      ...expense,
      createdAt: new Date().toISOString(),
    });
    return db.expenses.get(id);
  },

  async update(id, updates) {
    await db.expenses.update(id, updates);
    return db.expenses.get(id);
  },

  async remove(id) {
    await db.expenses.delete(id);
  },

  async getByDateRange(startDate, endDate) {
    return db.expenses
      .where("date")
      .between(startDate, endDate)
      .reverse()
      .toArray();
  },

  async getByCategory(category) {
    return db.expenses.where("category").equals(category).reverse().toArray();
  },

  async getByMonth(year, month) {
    const startDate = new Date(year, month, 1).toISOString();
    const endDate = new Date(year, month + 1, 0, 23, 59, 59).toISOString();
    return this.getByDateRange(startDate, endDate);
  },

  async getStatsByCategory() {
    const expenses = await this.getAll();
    const stats = {};

    expenses.forEach((expense) => {
      if (!stats[expense.category]) {
        stats[expense.category] = {
          category: expense.category,
          total: 0,
          count: 0,
          expenses: [],
        };
      }
      stats[expense.category].total += expense.amount;
      stats[expense.category].count += 1;
      stats[expense.category].expenses.push(expense);
    });

    // Calculate average for each category
    const result = Object.values(stats).map((stat) => ({
      ...stat,
      average: stat.count > 0 ? stat.total / stat.count : 0,
    }));

    return result.sort((a, b) => b.total - a.total);
  },

  async getStatsByMonth() {
    const expenses = await this.getAll();
    const stats = {};

    expenses.forEach((expense) => {
      const date = new Date(expense.date);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

      if (!stats[key]) {
        stats[key] = {
          month: key,
          label: date.toLocaleDateString("fr-FR", {
            month: "long",
            year: "numeric",
          }),
          total: 0,
          count: 0,
          average: 0,
        };
      }
      stats[key].total += expense.amount;
      stats[key].count += 1;
    });

    // Calculate average for each month
    const result = Object.values(stats).map((stat) => ({
      ...stat,
      average: stat.count > 0 ? stat.total / stat.count : 0,
    }));

    return result.sort((a, b) => b.month.localeCompare(a.month));
  },

  async getStatsByDay(days = 30) {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const expenses = await this.getByDateRange(
      startDate.toISOString(),
      endDate.toISOString(),
    );

    const stats = {};

    expenses.forEach((expense) => {
      const date = expense.date.split("T")[0];

      if (!stats[date]) {
        stats[date] = { date, total: 0, count: 0 };
      }
      stats[date].total += expense.amount;
      stats[date].count += 1;
    });

    return Object.values(stats).sort((a, b) => a.date.localeCompare(b.date));
  },
};

/**
 * Chat messages operations
 */
export const chatDB = {
  async getAll() {
    return db.chatMessages.orderBy("timestamp").toArray();
  },

  async add(message) {
    const id = await db.chatMessages.add({
      ...message,
      timestamp: message.timestamp || new Date().toISOString(),
    });
    return db.chatMessages.get(id);
  },

  async clear() {
    await db.chatMessages.clear();
  },
};

/**
 * Reset all data
 */
export async function resetDatabase() {
  await db.transaction(
    "rw",
    db.settings,
    db.categories,
    db.expenses,
    db.chatMessages,
    async () => {
      await db.expenses.clear();
      await db.chatMessages.clear();
      await db.settings.put({ key: "monthlyIncome", value: 0 });
    },
  );
}

export default db;
