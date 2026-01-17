import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Send,
  Bot,
  User,
  Trash2,
  Loader2,
  WifiOff,
  Sparkles,
  Zap,
  Brain,
  Wallet,
  TrendingDown,
  PiggyBank,
  Tags,
} from "lucide-react";
import { sendChatMessage, getGreetingMessage } from "@/services/aiService";
import { useBudgetStore } from "@/store/useBudgetStore";

/**
 * Page Assistant IA avec interface de chat
 * Utilise Zustand pour l'état global et la persistence
 */
export default function Advice() {
  const monthlyIncome = useBudgetStore((state) => state.monthlyIncome);
  const expenses = useBudgetStore((state) => state.expenses);
  const categories = useBudgetStore((state) => state.categories);
  const chatMessages = useBudgetStore((state) => state.chatMessages);
  const addChatMessage = useBudgetStore((state) => state.addChatMessage);
  const clearChatMessages = useBudgetStore((state) => state.clearChatMessages);
  const getTotalExpenses = useBudgetStore((state) => state.getTotalExpenses);
  const getRemainingBalance = useBudgetStore(
    (state) => state.getRemainingBalance,
  );
  const getExpensesByCategory = useBudgetStore(
    (state) => state.getExpensesByCategory,
  );
  const isDbReady = useBudgetStore((state) => state.isDbReady);

  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [greetingSent, setGreetingSent] = useState(false);
  const scrollAreaRef = useRef(null);
  const inputRef = useRef(null);

  const totalExpenses = getTotalExpenses();
  const balance = getRemainingBalance();

  const financialData = {
    monthlyIncome,
    totalExpenses,
    balance,
    expenses,
    categories,
    expensesByCategory: getExpensesByCategory(),
  };

  const scrollToBottom = () => {
    if (!scrollAreaRef.current) return;

    // Try Radix ScrollArea viewport first
    const viewport = scrollAreaRef.current.querySelector(
      "[data-radix-scroll-area-viewport]",
    );
    if (viewport) {
      viewport.scrollTop = viewport.scrollHeight;
      return;
    }

    // Fallback to container scroll
    if (scrollAreaRef.current.scrollHeight !== undefined) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (isDbReady && !greetingSent && chatMessages.length === 0) {
      const greeting = getGreetingMessage(financialData);
      addChatMessage({
        role: "assistant",
        content: greeting,
      });
      setGreetingSent(true);
    }
  }, [isDbReady, greetingSent, chatMessages.length]);

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages.length]);

  const handleSendMessage = async (e) => {
    e?.preventDefault();
    const trimmedMessage = inputMessage.trim();
    if (!trimmedMessage || isLoading) return;

    addChatMessage({
      role: "user",
      content: trimmedMessage,
    });

    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await sendChatMessage(
        trimmedMessage,
        chatMessages,
        financialData,
      );

      addChatMessage({
        role: "assistant",
        content: response.content,
        isMock: response.isMock,
      });
    } catch (error) {
      console.error("Erreur envoi message:", error);
      addChatMessage({
        role: "assistant",
        content:
          "Désolé, une erreur s'est produite. Veuillez réessayer plus tard.",
        isError: true,
      });
    }

    setIsLoading(false);
    inputRef.current?.focus();
  };

  const handleClearHistory = () => {
    if (!confirm("Êtes-vous sûr de vouloir effacer l'historique du chat ?"))
      return;

    clearChatMessages();
    const greeting = getGreetingMessage(financialData);
    addChatMessage({
      role: "assistant",
      content: greeting,
    });
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    try {
      return new Date(timestamp).toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "";
    }
  };

  const suggestedQuestions = [
    "Comment puis-je économiser plus ?",
    "Analyse mes dépenses",
    "Des conseils pour ce mois ?",
    "Où dépensé-je trop ?",
  ];

  const handleSuggestedQuestion = (question) => {
    setInputMessage(question);
    inputRef.current?.focus();
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-violet-500 via-purple-500 to-fuchsia-500 p-8 text-white shadow-2xl shadow-violet-500/25">
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 sm:flex-row">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Badge className="border-0 bg-white/20 text-white hover:bg-white/30">
                <Brain className="mr-1 h-3 w-3" />
                Intelligence Artificielle
              </Badge>
              <Badge className="border-0 bg-white/20 text-white hover:bg-white/30">
                <Zap className="mr-1 h-3 w-3" />
                Gemini 1.5 Flash
              </Badge>
            </div>
            <h1 className="mb-2 flex items-center gap-3 text-4xl font-bold tracking-tight">
              <Sparkles className="h-10 w-10" />
              Assistant IA
            </h1>
            <p className="max-w-md text-lg text-white/80">
              Votre conseiller financier personnel alimenté par
              l&apos;intelligence artificielle.
            </p>
          </div>
          {chatMessages.length > 1 && (
            <Button
              variant="secondary"
              size="sm"
              onClick={handleClearHistory}
              className="self-start border-white/20 hover:bg-white/20 hover:text-white"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Effacer
            </Button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="group relative overflow-hidden border-0 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="absolute inset-0 bg-linear-to-br from-emerald-500/10 to-teal-500/10" />
          <CardContent className="relative p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-linear-to-br from-emerald-500 to-teal-600 p-2.5 shadow-lg shadow-emerald-500/30">
                <Wallet className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Revenu</p>
                <p className="text-xl font-bold">
                  {monthlyIncome.toFixed(2)} €
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden border-0 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="absolute inset-0 bg-linear-to-br from-rose-500/10 to-red-500/10" />
          <CardContent className="relative p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-linear-to-br from-rose-500 to-red-600 p-2.5 shadow-lg shadow-rose-500/30">
                <TrendingDown className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Dépenses</p>
                <p className="text-xl font-bold">
                  {totalExpenses.toFixed(2)} €
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden border-0 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div
            className={`absolute inset-0 bg-linear-to-br ${balance >= 0 ? "from-blue-500/10 to-indigo-500/10" : "from-red-500/10 to-rose-500/10"}`}
          />
          <CardContent className="relative p-4">
            <div className="flex items-center gap-3">
              <div
                className={`rounded-xl bg-linear-to-br ${balance >= 0 ? "from-blue-500 to-indigo-600 shadow-blue-500/30" : "from-red-500 to-rose-600 shadow-red-500/30"} p-2.5 shadow-lg`}
              >
                <PiggyBank className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Solde</p>
                <p
                  className={`text-xl font-bold ${balance >= 0 ? "" : "text-red-500"}`}
                >
                  {balance.toFixed(2)} €
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden border-0 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="absolute inset-0 bg-linear-to-br from-violet-500/10 to-purple-500/10" />
          <CardContent className="relative p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-linear-to-br from-violet-500 to-purple-600 p-2.5 shadow-lg shadow-violet-500/30">
                <Tags className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Catégories</p>
                <p className="text-xl font-bold">{categories.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Chat Card */}
      <Card className="flex h-[500px] flex-col overflow-hidden border-0 shadow-xl shadow-black/5 dark:shadow-black/20">
        <CardHeader className="border-b bg-linear-to-r from-violet-500/5 to-purple-500/5 pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="rounded-lg bg-linear-to-br from-violet-500 to-purple-600 p-1.5 shadow-lg shadow-violet-500/30">
              <Bot className="h-4 w-4 text-white" />
            </div>
            Conversation
            <Badge variant="secondary" className="ml-auto gap-1 text-xs">
              <Sparkles className="h-3 w-3" />
              IA Active
            </Badge>
          </CardTitle>
        </CardHeader>

        <ScrollArea ref={scrollAreaRef} className="min-h-0 flex-1 p-4">
          <div className="space-y-6">
            {chatMessages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <Avatar
                  className={`h-9 w-9 shrink-0 shadow-lg ${
                    message.role === "user"
                      ? "bg-linear-to-br from-blue-500 to-indigo-600 shadow-blue-500/25"
                      : "bg-linear-to-br from-violet-500 to-purple-600 shadow-violet-500/25"
                  }`}
                >
                  <AvatarFallback
                    className={
                      message.role === "user"
                        ? "bg-linear-to-br from-blue-500 to-indigo-600 text-white"
                        : "bg-linear-to-br from-violet-500 to-purple-600 text-white"
                    }
                  >
                    {message.role === "user" ? (
                      <User className="h-4 w-4" />
                    ) : (
                      <Bot className="h-4 w-4" />
                    )}
                  </AvatarFallback>
                </Avatar>
                <div
                  className={`flex max-w-[80%] flex-col ${message.role === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`rounded-2xl px-4 py-3 shadow-sm ${
                      message.role === "user"
                        ? "rounded-br-md bg-linear-to-br from-blue-500 to-indigo-600 text-white shadow-blue-500/20"
                        : message.isError
                          ? "rounded-bl-md border border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300"
                          : "rounded-bl-md border border-gray-200 bg-linear-to-br from-gray-50 to-gray-100 dark:border-gray-700 dark:from-gray-800 dark:to-gray-900"
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2 px-1">
                    <span className="text-muted-foreground text-xs">
                      {formatTime(message.timestamp)}
                    </span>
                    {message.isOffline && (
                      <Badge
                        variant="outline"
                        className="h-5 gap-1 border-amber-300 text-[10px] text-amber-600 dark:border-amber-700 dark:text-amber-400"
                      >
                        <WifiOff className="h-2.5 w-2.5" />
                        Hors ligne
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3">
                <Avatar className="h-9 w-9 shrink-0 bg-linear-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-500/25">
                  <AvatarFallback className="bg-linear-to-br from-violet-500 to-purple-600 text-white">
                    <Bot className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="rounded-2xl rounded-bl-md border border-gray-200 bg-linear-to-br from-gray-50 to-gray-100 px-4 py-3 shadow-sm dark:border-gray-700 dark:from-gray-800 dark:to-gray-900">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-violet-500" />
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-violet-500"
                      style={{ animationDelay: "0.15s" }}
                    />
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-violet-500"
                      style={{ animationDelay: "0.3s" }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {chatMessages.length <= 1 && (
          <div className="px-4 pb-3">
            <div className="mb-3 flex items-center gap-2">
              <Zap className="h-4 w-4 text-violet-500" />
              <p className="text-muted-foreground text-sm font-medium">
                Questions suggérées
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="h-8 rounded-full border-violet-200 text-xs transition-all duration-200 hover:border-violet-400 hover:bg-violet-50 dark:border-violet-800 dark:hover:border-violet-600 dark:hover:bg-violet-950"
                  onClick={() => handleSuggestedQuestion(question)}
                >
                  <Sparkles className="mr-1 h-3 w-3 text-violet-500" />
                  {question}
                </Button>
              ))}
            </div>
          </div>
        )}

        <CardContent className="shrink-0 border-t bg-linear-to-r from-violet-500/5 to-purple-500/5 p-4 pt-3">
          <form onSubmit={handleSendMessage} className="flex gap-3">
            <Input
              ref={inputRef}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Posez votre question sur vos finances..."
              disabled={isLoading}
              className="flex-1 rounded-full border-violet-200 px-4 focus:border-violet-400 focus-visible:ring-violet-400 dark:border-violet-800 dark:focus:border-violet-600"
            />
            <Button
              type="submit"
              disabled={isLoading || !inputMessage.trim()}
              className="rounded-full bg-linear-to-r from-violet-500 to-purple-600 shadow-lg shadow-violet-500/25 transition-all duration-200 hover:from-violet-600 hover:to-purple-700"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
