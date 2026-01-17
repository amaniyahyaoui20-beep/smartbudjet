import { db } from "./database";
import demoData from "../data/demo-data.json";

/**
 * Export all data as JSON for sharing
 * This allows bundling data with the project
 */
export async function exportAllData() {
  const [settings, categories, expenses, chatMessages] = await Promise.all([
    db.settings.toArray(),
    db.categories.toArray(),
    db.expenses.toArray(),
    db.chatMessages.toArray(),
  ]);

  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    data: {
      settings,
      categories,
      expenses,
      chatMessages,
    },
  };
}

/**
 * Import data from JSON export
 */
export async function importData(jsonData) {
  const { data } = jsonData;

  await db.transaction(
    "rw",
    db.settings,
    db.categories,
    db.expenses,
    db.chatMessages,
    async () => {
      // Clear existing data
      await db.settings.clear();
      await db.categories.clear();
      await db.expenses.clear();
      await db.chatMessages.clear();

      // Import new data (remove ids to let Dexie auto-generate them)
      if (data.settings?.length) {
        await db.settings.bulkAdd(data.settings.map(({ ...rest }) => rest));
      }
      if (data.categories?.length) {
        await db.categories.bulkAdd(data.categories.map(({ ...rest }) => rest));
      }
      if (data.expenses?.length) {
        await db.expenses.bulkAdd(data.expenses.map(({ ...rest }) => rest));
      }
      if (data.chatMessages?.length) {
        await db.chatMessages.bulkAdd(
          data.chatMessages.map(({ ...rest }) => rest),
        );
      }
    },
  );
}

/**
 * Load bundled demo data - useful for sharing the project
 */
export async function loadDemoData() {
  await importData(demoData);
}

/**
 * Download data as JSON file
 */
export async function downloadDataAsJson() {
  const data = await exportAllData();
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `smartbudget-backup-${new Date().toISOString().split("T")[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Load data from JSON file
 */
export async function loadDataFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const jsonData = JSON.parse(e.target.result);
        await importData(jsonData);
        resolve(true);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = reject;
    reader.readAsText(file);
  });
}
