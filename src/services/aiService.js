/**
 * AI Chat Service for SmartBudget
 * Provides a conversational financial assistant using Gemini FREE TIER
 */

import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";
const GEMINI_MODEL =
  import.meta.env.VITE_GEMINI_MODEL || "gemini-3-flash-preview";

if (!GEMINI_API_KEY) {
  console.warn(
    "VITE_GEMINI_API_KEY not set. AI requests will fall back to mock responses."
  );
}
console.log("Using Gemini model:", GEMINI_MODEL);

const genAI = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
/**
 * Build the system context with user's financial data
 */
function buildSystemContext(financialData) {
  const { monthlyIncome, totalExpenses, balance, expensesByCategory } =
    financialData;

  const categoryBreakdown = Array.isArray(expensesByCategory)
    ? expensesByCategory
        .filter((cat) => cat.value > 0)
        .map((cat) => `  - ${cat.name}: ${cat.value.toFixed(2)}€`)
        .join("\n")
    : "";

  return `Tu es un assistant financier intelligent et bienveillant pour l'application SmartBudget.
Tu aides les utilisateurs à mieux gérer leur budget personnel.

CONTEXTE FINANCIER DE L'UTILISATEUR:
- Revenu mensuel: ${monthlyIncome?.toFixed(2) || 0}€
- Total des dépenses: ${totalExpenses?.toFixed(2) || 0}€
- Solde restant: ${balance?.toFixed(2) || 0}€

Répartition des dépenses par catégorie:
${categoryBreakdown || "  Aucune dépense enregistrée"}

INSTRUCTIONS:
- Réponds toujours en français
- Sois concis mais utile (2-4 phrases par réponse)
- Donne des conseils pratiques et personnalisés
- Ramène la conversation sur la gestion financière si nécessaire
- Utilise des emojis
- Ne réponds jamais avec du JSON`;
}

/**
 * Generate mock response
 */
function generateMockResponse(userMessage, financialData) {
  const { monthlyIncome, totalExpenses, balance, expensesByCategory } =
    financialData;

  const income = monthlyIncome || 0;
  const remainingBalance = balance || 0;
  const spendingRatio = income > 0 ? (totalExpenses / income) * 100 : 0;

  const topCategory = Array.isArray(expensesByCategory)
    ? [...expensesByCategory].sort((a, b) => b.value - a.value)[0]
    : null;

  const lower = userMessage.toLowerCase();

  if (lower.includes("conseil") || lower.includes("aide")) {
    if (spendingRatio > 80) {
      return `⚠️ Vous dépensez ${spendingRatio.toFixed(
        0
      )}% de vos revenus. Essayez de réduire les dépenses en ${
        topCategory?.name || "priorité"
      } et appliquez la règle 50/30/20.`;
    }
    return `📊 Votre budget est plutôt bien géré. En réduisant légèrement ${
      topCategory?.name || "certaines dépenses"
    }, vous pourriez épargner davantage.`;
  }

  if (lower.includes("épargne")) {
    const target = income * 0.2;
    return `💰 Objectif recommandé: ${target.toFixed(
      2
    )}€ d’épargne/mois. Solde actuel: ${remainingBalance.toFixed(
      2
    )}€.`;
  }

  if (lower.includes("bonjour") || lower.includes("salut")) {
    return `👋 Bonjour! Votre budget mensuel est de ${income.toFixed(
      2
    )}€. Comment puis-je vous aider aujourd’hui?`;
  }

  return `🤔 Avec un solde de ${remainingBalance.toFixed(
    2
  )}€, je vous conseille de prioriser vos dépenses essentielles.`;
}

/**
 * Check connectivity
 */
async function checkOnline() {
  if (typeof navigator !== "undefined" && !navigator.onLine) return false;
  try {
    await fetch("https://www.gstatic.com/generate_204", {
      mode: "no-cors",
      cache: "no-store",
    });
    return true;
  } catch {
    return false;
  }
}

/**
 * Send chat message
 */
export async function sendChatMessage(
  userMessage,
  chatHistory,
  financialData
) {
  const isOnline = await checkOnline();

  if (!isOnline || !GEMINI_API_KEY) {
    return {
      content: generateMockResponse(userMessage, financialData),
      isMock: true,
      isOffline: !isOnline,
      reason: !isOnline ? "offline" : "no-api-key",
    };
  }

  try {
    const systemContext = buildSystemContext(financialData);

    const historyText = Array.isArray(chatHistory)
      ? chatHistory
          .map(
            (m) =>
              `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`
          )
          .join("\n")
      : "";

    const prompt = [systemContext, historyText, `User: ${userMessage}`]
      .filter(Boolean)
      .join("\n\n");

    // Try the configured model, then fall back to a known newer model if needed
    const fallbackModel = import.meta.env.VITE_GEMINI_FALLBACK_MODEL || "gemini-3-flash-preview";
    const modelsToTry = Array.from(new Set([GEMINI_MODEL, fallbackModel]));
    let response = null;
    let lastErr = null;

    for (const model of modelsToTry) {
      try {
        console.log(`Attempting model: ${model}`);
        response = await genAI.models.generateContent({
          model,
          contents: prompt,
          temperature: 0.6,
          maxOutputTokens: 512,
        });
        break;
      } catch (e) {
        lastErr = e;
        console.warn(`Model ${model} failed:`, e);
      }
    }

    if (!response) throw lastErr || new Error("No Gemini response from any model");

    // Try common response shapes: `text` (SDK sample) or nested output content
    const text =
      response?.text ||
      response?.output?.[0]?.content?.[0]?.text ||
      response?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text)
        .join("") || null;

    if (!text) throw new Error("No Gemini text");

    return { content: text.trim(), isMock: false };
  } catch (err) {
    console.warn("Gemini failed:", err);
    return {
      content: generateMockResponse(userMessage, financialData),
      isMock: true,
      isOffline: false,
      reason: "gemini-error",
    };
  }
}

/**
 * Initial greeting
 */
export function getGreetingMessage(financialData) {
  const { monthlyIncome, totalExpenses, balance } = financialData;
  const income = monthlyIncome || 0;
  const remainingBalance = balance || 0;

  if (!income) {
    return `👋 Bienvenue sur SmartBudget! Configurez votre revenu mensuel pour commencer.`;
  }

  const ratio = income > 0 ? (totalExpenses / income) * 100 : 0;

  if (ratio > 80) {
    return `⚠️ Vous avez utilisé ${ratio.toFixed(
      0
    )}% de votre budget. Souhaitez-vous des conseils?`;
  }

  return `👋 Bonjour! Il vous reste ${remainingBalance.toFixed(
    2
  )}€ sur ${income.toFixed(2)}€.`;
}

export default {
  sendChatMessage,
  getGreetingMessage,
};
