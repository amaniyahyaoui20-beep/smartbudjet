/**
 * Utility functions for budget calculations
 * These functions handle all the core business logic for the SmartBudget app
 */

/**
 * Calculate the total of all expenses
 * @param {Array} expenses - Array of expense objects
 * @returns {number} Total sum of all expense amounts
 */
export function calculateTotalExpenses(expenses) {
  if (!expenses || expenses.length === 0) return 0;
  return expenses.reduce((total, expense) => total + expense.amount, 0);
}

/**
 * Calculate remaining balance after expenses
 * @param {number} income - Monthly income
 * @param {number} totalExpenses - Total expenses
 * @returns {number} Remaining balance (can be negative if overspent)
 */
export function calculateRemainingBalance(income, totalExpenses) {
  return income - totalExpenses;
}

/**
 * Group expenses by category and calculate totals
 * @param {Array} expenses - Array of expense objects
 * @returns {Object} Object with category names as keys and totals as values
 */
export function groupExpensesByCategory(expenses) {
  if (!expenses || expenses.length === 0) return {};

  return expenses.reduce((groups, expense) => {
    const category = expense.category;
    if (!groups[category]) {
      groups[category] = 0;
    }
    groups[category] += expense.amount;
    return groups;
  }, {});
}

/**
 * Calculate percentage of income spent per category
 * @param {Object} categoryTotals - Object with category totals
 * @param {number} income - Monthly income
 * @returns {Object} Object with category names and percentage values
 */
export function calculateCategoryPercentages(categoryTotals, income) {
  if (!income || income === 0) return {};

  const percentages = {};
  for (const [category, amount] of Object.entries(categoryTotals)) {
    percentages[category] = ((amount / income) * 100).toFixed(1);
  }
  return percentages;
}

/**
 * Group expenses by date (for line chart)
 * @param {Array} expenses - Array of expense objects
 * @returns {Array} Array of objects with date and total for each day
 */
export function groupExpensesByDate(expenses) {
  if (!expenses || expenses.length === 0) return [];

  const grouped = expenses.reduce((groups, expense) => {
    const date = expense.date;
    if (!groups[date]) {
      groups[date] = 0;
    }
    groups[date] += expense.amount;
    return groups;
  }, {});

  return Object.entries(grouped)
    .map(([date, total]) => ({ date, total }))
    .sort((a, b) => new Date(a.date) - new Date(b.date));
}

/**
 * Validate expense input
 * @param {number} amount - Expense amount
 * @param {string} category - Expense category
 * @returns {Object} Validation result with isValid boolean and error message
 */
export function validateExpense(amount, category) {
  if (amount === undefined || amount === null || amount === "") {
    return { isValid: false, error: "Amount is required" };
  }

  const numAmount = Number(amount);

  if (isNaN(numAmount)) {
    return { isValid: false, error: "Amount must be a number" };
  }

  if (numAmount <= 0) {
    return { isValid: false, error: "Amount must be greater than 0" };
  }

  if (!category || category.trim() === "") {
    return { isValid: false, error: "Category is required" };
  }

  return { isValid: true, error: null };
}

/**
 * Validate income input
 * @param {number} income - Monthly income
 * @returns {Object} Validation result with isValid boolean and error message
 */
export function validateIncome(income) {
  if (income === undefined || income === null || income === "") {
    return { isValid: false, error: "Income is required" };
  }

  const numIncome = Number(income);

  if (isNaN(numIncome)) {
    return { isValid: false, error: "Income must be a number" };
  }

  if (numIncome < 0) {
    return { isValid: false, error: "Income cannot be negative" };
  }

  return { isValid: true, error: null };
}

/**
 * Format currency for display
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code (default: EUR)
 * @returns {string} Formatted currency string
 */
export function formatCurrency(amount, currency = "EUR") {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: currency,
  }).format(amount);
}

/**
 * Generate unique ID for expenses
 * @returns {string} Unique identifier
 */
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
