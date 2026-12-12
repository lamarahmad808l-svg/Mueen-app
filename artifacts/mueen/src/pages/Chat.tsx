import { useEffect, useRef, useState } from "react";
import { SendHorizonal, Sparkles } from "lucide-react";
import { supabase, type ChatMessage } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";
import { AppShell } from "@/pages/Dashboard";

export default function Chat() {
  const { user, profile } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data } = await supabase
        .from("chat_messages")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: true })
        .limit(100);
      setMessages((data as ChatMessage[]) ?? []);
    })();
  }, [user]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !input.trim() || busy) return;
    setBusy(true);
    const content = input.trim();
    setInput("");

    const { data: saved } = await supabase
      .from("chat_messages")
      .insert({ user_id: user.id, role: "user", content })
      .select()
      .single();

    if (saved) setMessages((prev) => [...prev, saved as ChatMessage]);

    // Local smart reply (offline assistant)
    const lower = content.toLowerCase();
    let reply: string;
    if (lower.includes("توفير") || lower.includes("أوفر") || lower.includes("اوفر")) {
      reply =
        "أفضل طرق التوفير: تقصير مدة الاستحمام دقيقتين، إصلاح الصنابير التقية، وتشغيل الغسالة بحمولة كاملة فقط. غالباً توفر هذا حتى ٢٠٪ من استهلاك بيتك.";
    } else if (lower.includes("خزان") || lower.includes("تعبئة")) {
      reply =
        "أنصح بتفقد مستوى الخزان صباحاً ومساءً، وترتيب التعبئة عندما ينزل عن ٣٠٪ — هكذا تتجنب نفاد المياه المفاجئ.";
    } else if (lower.includes("هدف")) {
      reply = `هدفك الحالي ${profile?.daily_goal_liters ?? 150} لتر يومياً. يمكنك تعديله من صفحة "حسابي" في أي وقت.`;
    } else {
      reply =
        "سؤال جيد! أنا هنا لمساعدتك في كل ما يتعلق بمياه بيتك: تتبع الاستهلاك، مستوى الخزان، ونصائح التوفير. جرّب أن تسألني «كيف أوفر المياه؟»";
    }

    const { data: replySaved } = await supabase
      .from("chat_messages")
      .insert({ user_id: user.id, role: "assistant", content: reply })
      .select()
      .single();

    if (replySaved) setMessages((prev) => [...prev, replySaved as ChatMessage]);
    setBusy(false);
  };

  return (
    <AppShell active="chat">
      <div className="flex flex-col h-[calc(100vh-11rem)] max-w-3xl mx-auto">
        <div className="flex-1 overflow-y-auto space-y-4 pb-4">
          {messages.length === 0 && (
            <div className="glass rounded-3xl p-8 text-center shadow-lg shadow-deep-900/5">
              <Sparkles className="h-10 w-10 text-mint-500 mx-auto" />
              <h2 className="mt-4 text-xl font-extrabold text-deep-950">
                كيف أستطيع مساعدتك اليوم؟
              </h2>
              <p className="font-tajawal mt-2 text-sm text-deep-800/70">
                اسألني عن توفير المياه، مستوى الخزان، أو أي نصيحة لبيتك.
              </p>
            </div>
          )}
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.role === "user" ? "justify-start" : "justify-end"}`}
            >
              <div
                className={`max-w-[80%] rounded-3xl px-5 py-3 text-sm leading-relaxed font-tajawal shadow-sm ${
                  m.role === "user"
                    ? "bg-deep-600 text-white rounded-tr-md"
                    : "glass text-deep-900 rounded-tl-md"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>
        <form onSubmit={send} className="glass rounded-3xl p-3 flex items-center gap-2 shadow-lg shadow-deep-900/5">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="اكتب سؤالك هنا..."
            className="flex-1 rounded-2xl bg-white/90 border border-deep-100 px-5 py-3 text-sm font-semibold outline-none focus:border-deep-400 focus:ring-4 focus:ring-deep-100"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="h-11 w-11 rounded-2xl bg-gradient-to-l from-deep-600 to-deep-500 flex items-center justify-center text-white shadow-md shadow-deep-600/25 disabled:opacity-50 hover:-translate-y-0.5 transition-all"
          >
            <SendHorizonal className="h-5 w-5 -scale-x-100" />
          </button>
        </form>
      </div>
    </AppShell>
  );
}
