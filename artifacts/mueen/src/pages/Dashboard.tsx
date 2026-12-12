import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Droplets,
  TrendingDown,
  TrendingUp,
  Plus,
  MessageCircle,
  LogOut,
  Sparkles,
  ShowerHead,
  Utensils,
  WashingMachine,
  GlassWater,
  Delete,
} from "lucide-react";
import { supabase, type WaterLog, type WaterLevel, type Profile } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";
import { Logo, WaterTank } from "@/components/ui";

const ACTIVITIES = [
  { key: "استحمام", icon: ShowerHead, liters: 60 },
  { key: "أطباق", icon: Utensils, liters: 25 },
  { key: "غسيل", icon: WashingMachine, liters: 80 },
  { key: "وضوء", icon: Droplets, liters: 10 },
  { key: "شرب", icon: GlassWater, liters: 4 },
];

function activityIcon(name: string) {
  return ACTIVITIES.find((a) => a.key === name)?.icon ?? Droplets;
}

export function AppShell({
  children,
  active,
}: {
  children: React.ReactNode;
  active: "dashboard" | "chat" | "profile";
}) {
  const navigate = useNavigate();
  const { signOut } = useAuth();

  const links = [
    { key: "dashboard", label: "الرئيسية", to: "/dashboard" },
    { key: "chat", label: "المساعد", to: "/chat" },
    { key: "profile", label: "حسابي", to: "/profile" },
  ] as const;

  return (
    <div className="min-h-screen bg-gradient-to-b from-deep-50 via-white to-sand-100">
      <header className="sticky top-0 z-40">
        <div className="glass border-b border-white/60 shadow-sm shadow-deep-900/5">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between py-3">
            <Link to="/dashboard">
              <Logo size="sm" />
            </Link>
            <nav className="flex items-center gap-1 sm:gap-2">
              {links.map((l) => (
                <Link
                  key={l.key}
                  to={l.to}
                  className={`rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                    active === l.key
                      ? "bg-deep-600 text-white shadow-md shadow-deep-600/25"
                      : "text-deep-700 hover:bg-deep-50"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <button
                onClick={async () => {
                  await signOut();
                  navigate("/");
                }}
                className="ms-2 rounded-xl p-2 text-deep-500 hover:bg-red-50 hover:text-red-500 transition-colors"
                title="تسجيل الخروج"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </nav>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8">{children}</main>
    </div>
  );
}

export default function Dashboard() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [logs, setLogs] = useState<WaterLog[]>([]);
  const [levels, setLevels] = useState<WaterLevel[]>([]);
  const [profileRow, setProfileRow] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [showLogSheet, setShowLogSheet] = useState(false);
  const [tankPercent, setTankPercent] = useState(65);
  const [savingLevel, setSavingLevel] = useState(false);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [logsRes, levelsRes, profRes] = await Promise.all([
        supabase
          .from("water_logs")
          .select("*")
          .eq("user_id", user.id)
          .order("logged_at", { ascending: false })
          .limit(50),
        supabase
          .from("water_levels")
          .select("*")
          .eq("user_id", user.id)
          .order("recorded_at", { ascending: false })
          .limit(30),
        supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
      ]);
      setLogs((logsRes.data as WaterLog[]) ?? []);
      setLevels((levelsRes.data as WaterLevel[]) ?? []);
      setProfileRow((profRes.data as Profile | null) ?? null);
      if (levelsRes.data && levelsRes.data.length > 0) {
        setTankPercent(Number((levelsRes.data as WaterLevel[])[0].tank_level_percent));
      }
      setLoading(false);
    })();
  }, [user]);

  const todayLiters = useMemo(() => {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    return logs
      .filter((l) => new Date(l.logged_at) >= start)
      .reduce((sum, l) => sum + Number(l.liters), 0);
  }, [logs]);

  const weekLiters = useMemo(() => {
    const start = new Date();
    start.setDate(start.getDate() - 7);
    return logs
      .filter((l) => new Date(l.logged_at) >= start)
      .reduce((sum, l) => sum + Number(l.liters), 0);
  }, [logs]);

  const dailyGoal = profileRow?.daily_goal_liters ?? 150;
  const goalProgress = Math.min(100, Math.round((todayLiters / dailyGoal) * 100));

  // last 7 days chart data
  const chart = useMemo(() => {
    const days: { label: string; liters: number }[] = [];
    const names = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);
      const end = new Date(d);
      end.setDate(end.getDate() + 1);
      const liters = logs
        .filter((l) => {
          const t = new Date(l.logged_at);
          return t >= d && t < end;
        })
        .reduce((sum, l) => sum + Number(l.liters), 0);
      days.push({ label: names[d.getDay()], liters });
    }
    return days;
  }, [logs]);

  const maxChart = Math.max(...chart.map((c) => c.liters), 50);

  const addLog = async (activity: string, liters: number) => {
    if (!user) return;
    const { data } = await supabase
      .from("water_logs")
      .insert({ user_id: user.id, activity, liters })
      .select()
      .single();
    if (data) {
      setLogs((prev) => [data as WaterLog, ...prev]);
    }
    setShowLogSheet(false);
  };

  const saveTankLevel = async () => {
    if (!user) return;
    setSavingLevel(true);
    const { data } = await supabase
      .from("water_levels")
      .insert({
        user_id: user.id,
        tank_level_percent: tankPercent,
        reading_source: "manual",
      })
      .select()
      .single();
    if (data) {
      setLevels((prev) => [data as WaterLevel, ...prev]);
    }
    setSavingLevel(false);
  };

  if (loading) {
    return (
      <AppShell active="dashboard">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-40 rounded-3xl bg-deep-100/70 animate-pulse" />
          ))}
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell active="dashboard">
      {/* greeting */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-deep-950">
            مرحباً، {profileRow?.full_name || "صديقي"} 👋
          </h1>
          <p className="font-tajawal mt-1 text-deep-800/70">
            {profileRow?.household_name || "بيتك"} — {profileRow?.governorate || "الأردن"}
          </p>
        </div>
        <button
          onClick={() => setShowLogSheet(true)}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-deep-600 to-deep-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-deep-600/25 hover:shadow-xl hover:-translate-y-0.5 transition-all"
        >
          <Plus className="h-4 w-4" />
          تسجيل استهلاك
        </button>
      </motion.div>

      {/* stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        {[
          {
            icon: Droplets,
            label: "استهلاك اليوم",
            value: `${todayLiters.toLocaleString("ar-JO")} لتر`,
            sub: `من هدف ${dailyGoal.toLocaleString("ar-JO")} لتر`,
            tone: "text-deep-600",
          },
          {
            icon: TrendingDown,
            label: "آخر ٧ أيام",
            value: `${weekLiters.toLocaleString("ar-JO")} لتر`,
            sub: "إجمالي أسبوعي",
            tone: "text-mint-600",
          },
          {
            icon: profile ? TrendingUp : TrendingDown,
            label: "مستوى الخزان",
            value: `${Math.round(tankPercent)}٪`,
            sub: profileRow?.tank_capacity_liters
              ? `سعة ${Number(profileRow.tank_capacity_liters).toLocaleString("ar-JO")} لتر`
              : "",
            tone: tankPercent > 30 ? "text-deep-600" : "text-red-500",
          },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass rounded-3xl p-6 shadow-lg shadow-deep-900/5 relative overflow-hidden"
          >
            <div className="absolute -left-6 -top-6 h-20 w-20 rounded-full bg-deep-100/60 blur-xl" aria-hidden />
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-deep-50 border border-deep-100 flex items-center justify-center">
                <s.icon className={`h-5 w-5 ${s.tone}`} strokeWidth={2} />
              </div>
              <span className="text-xs font-bold text-deep-500">{s.label}</span>
            </div>
            <div className="mt-4 text-3xl font-extrabold text-deep-950">{s.value}</div>
            {s.sub && <div className="mt-1 text-xs font-semibold text-deep-400">{s.sub}</div>}
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* weekly chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="lg:col-span-2 glass rounded-3xl p-6 shadow-lg shadow-deep-900/5"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-extrabold text-deep-950">الاستهلاك الأسبوعي</h2>
            <span className="text-xs font-bold text-deep-400">لتر / يوم</span>
          </div>
          <div className="flex items-end justify-between gap-2 sm:gap-4 h-44">
            {chart.map((c, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.max(6, (c.liters / maxChart) * 100)}%` }}
                  transition={{ duration: 0.7, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full max-w-10 rounded-t-xl bg-gradient-to-t from-deep-600 via-deep-500 to-deep-300 min-h-1.5 relative group"
                >
                  <span className="absolute -top-6 right-1/2 translate-x-1/2 text-[10px] font-extrabold text-deep-700 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {c.liters.toLocaleString("ar-JO")}
                  </span>
                </motion.div>
                <span className="text-[10px] font-bold text-deep-500">{c.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* tank + goal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="glass rounded-3xl p-6 shadow-lg shadow-deep-900/5 flex flex-col"
        >
          <h2 className="text-lg font-extrabold text-deep-950 mb-4">خزانك الآن</h2>
          <WaterTank percent={tankPercent} className="h-48" />
          <div className="mt-5">
            <label className="text-xs font-bold text-deep-500">
              حدّث المستوى: {Math.round(tankPercent)}٪
            </label>
            <input
              type="range"
              min={0}
              max={100}
              value={tankPercent}
              onChange={(e) => setTankPercent(Number(e.target.value))}
              className="w-full mt-2 accent-deep-500"
            />
            <button
              onClick={saveTankLevel}
              disabled={savingLevel}
              className="mt-3 w-full rounded-xl bg-deep-50 border border-deep-200 py-2.5 text-xs font-extrabold text-deep-700 hover:bg-deep-100 transition-colors disabled:opacity-60"
            >
              {savingLevel ? "جارٍ الحفظ..." : "حفظ القراءة"}
            </button>
          </div>
        </motion.div>

        {/* goal progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="lg:col-span-2 glass rounded-3xl p-6 shadow-lg shadow-deep-900/5"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold text-deep-950">هدف اليوم</h2>
            <span className="text-xs font-bold text-mint-600">
              {goalProgress}٪ من الهدف
            </span>
          </div>
          <div className="h-4 rounded-full bg-deep-100 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${goalProgress}%` }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className={`h-full rounded-full ${
                goalProgress > 100
                  ? "bg-gradient-to-l from-red-400 to-red-500"
                  : "bg-gradient-to-l from-mint-500 to-deep-400"
              }`}
            />
          </div>
          {/* recent activity */}
          <h3 className="mt-6 text-sm font-extrabold text-deep-900">آخر الأنشطة</h3>
          {logs.length === 0 ? (
            <p className="font-tajawal mt-3 text-sm text-deep-500">
              لا توجد أنشطة مسجلة بعد — اضغط "تسجيل استهلاك" للبدء.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {logs.slice(0, 5).map((l) => {
                const Icon = activityIcon(l.activity);
                return (
                  <li
                    key={l.id}
                    className="flex items-center justify-between rounded-2xl bg-white/70 border border-deep-100 px-4 py-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-deep-50 flex items-center justify-center">
                        <Icon className="h-4 w-4 text-deep-500" />
                      </div>
                      <span className="text-sm font-bold text-deep-800">{l.activity}</span>
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-extrabold text-deep-900">
                        {Number(l.liters).toLocaleString("ar-JO")} لتر
                      </div>
                      <div className="text-[10px] font-semibold text-deep-400">
                        {new Date(l.logged_at).toLocaleTimeString("ar-JO", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </motion.div>

        {/* AI tip card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-deep-800 to-deep-950 p-6 shadow-xl shadow-deep-900/20"
        >
          <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-mint-400/20 blur-2xl" aria-hidden />
          <div className="relative">
            <div className="flex items-center gap-2 text-mint-300">
              <Sparkles className="h-5 w-5" />
              <span className="text-xs font-extrabold tracking-wide">اقتراح معين</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/90 font-tajawal">
              {tankPercent < 30
                ? "مستوى الخزان منخفض! يُنصح بتقليل الاستهلاك غير الضروري الآن وترتيب تعبئة الخزان قريباً."
                : goalProgress > 100
                  ? "تجاوزت هدف اليوم قليلاً — لا بأس. جرّب تقصير مدة الاستحمام دقيقة واحدة غداً."
                  : "أنت على المسار الصحيح اليوم! واصل هذا الأداء الرائع."}
            </p>
            <Link
              to="/chat"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/20 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-white/20 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              اسأل المساعد
            </Link>
          </div>
        </motion.div>
      </div>

      {/* log sheet (progressive disclosure) */}
      {showLogSheet && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-deep-950/40 backdrop-blur-sm"
          onClick={() => setShowLogSheet(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-lg glass rounded-t-3xl sm:rounded-3xl p-7 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-extrabold text-deep-950">ماذا استهلكت؟</h3>
              <Delete
                className="h-5 w-5 text-deep-400 cursor-pointer hover:text-red-500 transition-colors"
                onClick={() => setShowLogSheet(false)}
              />
            </div>
            <div className="grid grid-cols-1 gap-3">
              {ACTIVITIES.map((a) => (
                <button
                  key={a.key}
                  onClick={() => addLog(a.key, a.liters)}
                  className="flex items-center justify-between rounded-2xl border border-deep-100 bg-white/80 px-5 py-4 hover:border-deep-400 hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-deep-50 border border-deep-100 flex items-center justify-center">
                      <a.icon className="h-5 w-5 text-deep-600" />
                    </div>
                    <span className="text-sm font-extrabold text-deep-900">{a.key}</span>
                  </div>
                  <span className="text-xs font-bold text-deep-500">
                    ~{a.liters} لتر
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AppShell>
  );
}
