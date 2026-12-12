import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Target, Home, Users } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";
import { AppShell } from "@/pages/Dashboard";
import { AuthShell } from "@/pages/Auth";

export default function Profile() {
  const navigate = useNavigate();
  const { user, profile, refreshProfile, signOut } = useAuth();
  const [goal, setGoal] = useState(Number(profile?.daily_goal_liters ?? 150));
  const [household, setHousehold] = useState(Number(profile?.household_size ?? 5));
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    if (!user) return;
    setBusy(true);
    await supabase
      .from("profiles")
      .update({
        daily_goal_liters: goal,
        household_size: household,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);
    await refreshProfile();
    setBusy(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <AppShell active="profile">
      <div className="max-w-lg mx-auto space-y-6">
        <div className="glass rounded-3xl p-7 shadow-lg shadow-deep-900/5">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-deep-500 to-deep-700 flex items-center justify-center text-2xl font-extrabold text-white shadow-lg shadow-deep-600/25">
              {(profile?.full_name || "م").charAt(0)}
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-deep-950">
                {profile?.full_name || "مستخدم معين"}
              </h1>
              <p dir="ltr" className="text-xs font-semibold text-deep-500 text-right">
                {user?.email}
              </p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl bg-white/80 border border-deep-100 p-4">
              <div className="flex items-center gap-2 text-deep-500 text-xs font-bold">
                <Home className="h-3.5 w-3.5" /> المنزل
              </div>
              <div className="mt-1 font-extrabold text-deep-900">
                {profile?.household_name || "بيتي"}
              </div>
            </div>
            <div className="rounded-2xl bg-white/80 border border-deep-100 p-4">
              <div className="flex items-center gap-2 text-deep-500 text-xs font-bold">
                <Users className="h-3.5 w-3.5" /> الأفراد
              </div>
              <div className="mt-1 font-extrabold text-deep-900">
                {profile?.household_size ?? "—"}
              </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-3xl p-7 shadow-lg shadow-deep-900/5">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-deep-950">
            <Target className="h-5 w-5 text-mint-500" />
            الإعدادات
          </h2>
          <label className="block mt-5 text-sm font-bold text-deep-900">
            الهدف اليومي: {goal.toLocaleString("ar-JO")} لتر
          </label>
          <input
            type="range"
            min={50}
            max={500}
            step={10}
            value={goal}
            onChange={(e) => setGoal(Number(e.target.value))}
            className="w-full mt-2 accent-deep-500"
          />
          <label className="block mt-4 text-sm font-bold text-deep-900">
            عدد أفراد الأسرة: {household}
          </label>
          <input
            type="range"
            min={1}
            max={12}
            value={household}
            onChange={(e) => setHousehold(Number(e.target.value))}
            className="w-full mt-2 accent-deep-500"
          />
          <button
            onClick={save}
            disabled={busy}
            className="mt-6 w-full rounded-xl bg-gradient-to-l from-deep-600 to-deep-500 py-3 text-sm font-extrabold text-white shadow-md shadow-deep-600/25 hover:-translate-y-0.5 transition-all disabled:opacity-60"
          >
            {busy ? "جارٍ الحفظ..." : saved ? "تم الحفظ ✓" : "حفظ التغييرات"}
          </button>
        </div>

        <button
          onClick={async () => {
            await signOut();
            navigate("/");
          }}
          className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-red-200 bg-red-50 py-3 text-sm font-extrabold text-red-600 hover:bg-red-100 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          تسجيل الخروج
        </button>
      </div>
    </AppShell>
  );
}
