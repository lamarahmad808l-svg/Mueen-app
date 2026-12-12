import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Users, Droplet, Target, Check, ArrowLeft, ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";
import { AuthShell } from "@/pages/Auth";

const GOVERNORATES = [
  "عمّان",
  "الزرقاء",
  "إربد",
  "العقبة",
  "الكرك",
  "الطفيلة",
  "مأدبا",
  "السلط",
  "جرش",
  "عجلون",
  "المفرق",
  "معان",
];

export default function Setup() {
  const navigate = useNavigate();
  const { user, refreshProfile } = useAuth();
  const [step, setStep] = useState(0);
  const [householdName, setHouseholdName] = useState("");
  const [governorate, setGovernorate] = useState("عمّان");
  const [householdSize, setHouseholdSize] = useState(5);
  const [tankCapacity, setTankCapacity] = useState(1000);
  const [dailyGoal, setDailyGoal] = useState(150);
  const [busy, setBusy] = useState(false);

  const steps = ["اسم المنزل", "الموقع", "تفاصيل الخزان", "هدف التوفير"];

  const finish = async () => {
    setBusy(true);
    if (user) {
      await supabase
        .from("profiles")
        .update({
          household_name: householdName || "بيتي",
          governorate,
          household_size: householdSize,
          tank_capacity_liters: tankCapacity,
          daily_goal_liters: dailyGoal,
          onboarding_completed: true,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id);
      await refreshProfile();
    }
    setBusy(false);
    navigate("/dashboard");
  };

  const optionBtn = (active: boolean) =>
    `rounded-2xl border-2 px-4 py-3 text-sm font-bold transition-all ${
      active
        ? "border-deep-500 bg-deep-50 text-deep-800 shadow-md shadow-deep-500/10"
        : "border-deep-100 bg-white/70 text-deep-700 hover:border-deep-300"
    }`;

  return (
    <AuthShell title="لنجهّز بيتك" subtitle="أربعة أسئلة سريعة حتى يفهم معين احتياجك">
      {/* progress */}
      <div className="flex items-center gap-1.5 mb-8">
        {steps.map((s, i) => (
          <div key={s} className="flex-1">
            <div
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i <= step ? "bg-gradient-to-l from-deep-500 to-mint-400" : "bg-deep-100"
              }`}
            />
            <div
              className={`mt-1.5 text-[10px] font-bold text-center ${
                i <= step ? "text-deep-600" : "text-deep-300"
              }`}
            >
              {s}
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.3 }}
          className="min-h-[240px]"
        >
          {step === 0 && (
            <div>
              <Home className="h-10 w-10 text-deep-400 mb-4" strokeWidth={1.6} />
              <label className="block text-sm font-bold text-deep-900 mb-2">
                ماذا تسمي منزلك؟
              </label>
              <input
                value={householdName}
                onChange={(e) => setHouseholdName(e.target.value)}
                placeholder="مثال: بيت العائلة"
                className="w-full rounded-xl border border-deep-200 bg-white/90 px-4 py-3 text-sm font-semibold outline-none focus:border-deep-400 focus:ring-4 focus:ring-deep-100"
              />
            </div>
          )}

          {step === 1 && (
            <div>
              <Users className="h-10 w-10 text-deep-400 mb-4" strokeWidth={1.6} />
              <label className="block text-sm font-bold text-deep-900 mb-3">
                كم عدد أفراد الأسرة؟
              </label>
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setHouseholdSize(n)}
                    className={`h-11 w-11 ${optionBtn(householdSize === n)}`}
                  >
                    {householdSize === n ? <Check className="h-4 w-4 mx-auto" /> : n}
                  </button>
                ))}
              </div>
              <label className="block text-sm font-bold text-deep-900 mt-6 mb-2">
                المحافظة
              </label>
              <select
                value={governorate}
                onChange={(e) => setGovernorate(e.target.value)}
                className="w-full rounded-xl border border-deep-200 bg-white/90 px-4 py-3 text-sm font-semibold outline-none focus:border-deep-400 focus:ring-4 focus:ring-deep-100"
              >
                {GOVERNORATES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          )}

          {step === 2 && (
            <div>
              <Droplet className="h-10 w-10 text-deep-400 mb-4" strokeWidth={1.6} />
              <label className="block text-sm font-bold text-deep-900 mb-3">
                سعة خزان المياه الرئيسي (لتر)
              </label>
              <div className="flex flex-wrap gap-2">
                {[500, 1000, 1500, 2000, 3000].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setTankCapacity(c)}
                    className={optionBtn(tankCapacity === c)}
                  >
                    {c.toLocaleString("ar-JO")} لتر
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <Target className="h-10 w-10 text-mint-500 mb-4" strokeWidth={1.6} />
              <label className="block text-sm font-bold text-deep-900 mb-2">
                هدف الاستهلاك اليومي (لتر/يوم)
              </label>
              <p className="font-tajawal text-xs text-deep-500 mb-4">
                اقتراح معين: حوالي {Math.max(50, householdSize * 30)} لتراً يومياً لعدد{" "}
                {householdSize} أفراد
              </p>
              <input
                type="range"
                min={50}
                max={500}
                step={10}
                value={dailyGoal}
                onChange={(e) => setDailyGoal(Number(e.target.value))}
                className="w-full accent-deep-500"
              />
              <div className="mt-3 text-center">
                <span className="text-3xl font-extrabold text-deep-800">
                  {dailyGoal.toLocaleString("ar-JO")}
                </span>
                <span className="mr-2 text-sm font-bold text-deep-500">لتر / يوم</span>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-deep-600 disabled:opacity-40 hover:bg-deep-50 transition-colors"
        >
          <ArrowRight className="h-4 w-4" />
          رجوع
        </button>
        {step < 3 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s + 1)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-deep-600 px-6 py-2.5 text-sm font-extrabold text-white shadow-md shadow-deep-600/25 hover:bg-deep-700 hover:-translate-y-0.5 transition-all"
          >
            التالي
            <ArrowLeft className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={finish}
            disabled={busy}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-l from-mint-500 to-deep-500 px-6 py-2.5 text-sm font-extrabold text-white shadow-md shadow-mint-500/25 hover:-translate-y-0.5 transition-all disabled:opacity-60"
          >
            <Check className="h-4 w-4" />
            {busy ? "جارٍ الحفظ..." : "إنهاء الإعداد"}
          </button>
        )}
      </div>
    </AuthShell>
  );
}
