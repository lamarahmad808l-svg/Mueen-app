import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Droplets, Mail, Lock, User as UserIcon, AlertCircle } from "lucide-react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Logo } from "@/components/ui";

export function CloudNotice() {
  if (isSupabaseConfigured) return null;
  return (
    <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-right">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
      <p className="font-tajawal text-sm leading-relaxed text-amber-800">
        خدمة قاعدة البيانات غير مرتبطة بعد، لذلك إنشاء الحساب وتسجيل الدخول
        لن يعملا حالياً. سيتم تفعيلهما تلقائياً بمجرد ربط الخدمة.
      </p>
    </div>
  );
}

export function AuthShell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-deep-50 via-white to-deep-100/60 overflow-hidden">
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-deep-200/40 blur-3xl" aria-hidden />
      <div className="absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-mint-300/25 blur-3xl" aria-hidden />
      <Droplets className="float-soft absolute top-24 right-[12%] h-8 w-8 text-deep-200" aria-hidden />
      <Droplets className="float-soft absolute bottom-32 left-[10%] h-6 w-6 text-mint-300" style={{ animationDelay: "2s" }} aria-hidden />

      <div className="relative min-h-screen flex items-center justify-center px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md"
        >
          <div className="flex justify-center mb-6">
            <Link to="/">
              <Logo size="lg" />
            </Link>
          </div>
          <div className="glass rounded-3xl p-8 shadow-2xl shadow-deep-900/10">
            <div className="text-center mb-7">
              <h1 className="text-2xl font-extrabold text-deep-950">{title}</h1>
              <p className="font-tajawal mt-2 text-sm text-deep-800/70">{subtitle}</p>
            </div>
            {children}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

const inputClasses =
  "w-full rounded-xl border border-deep-200 bg-white/90 px-11 py-3 text-sm font-semibold text-deep-900 placeholder:text-deep-300 placeholder:font-normal outline-none transition-all focus:border-deep-400 focus:ring-4 focus:ring-deep-100";

export function Login() {
  const navigate = useNavigate();
  const location = useLocation() as { state?: { email?: string } };
  const [email, setEmail] = useState(location.state?.email ?? "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const { error: err } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (err) {
      setError(
        err.message.includes("Invalid login")
          ? "البريد الإلكتروني أو كلمة المرور غير صحيحة"
          : "تعذر تسجيل الدخول، حاول مرة أخرى",
      );
      return;
    }
    navigate("/dashboard");
  };

  return (
    <AuthShell title="أهلاً بعودتك" subtitle="سجّل دخولك لمتابعة إدارة مياه بيتك">
      <CloudNotice />
      <form onSubmit={submit} className="mt-5 space-y-4">
        <div className="relative">
          <Mail className="absolute right-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-deep-300" />
          <input
            type="email"
            required
            dir="ltr"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`${inputClasses} text-right`}
          />
        </div>
        <div className="relative">
          <Lock className="absolute right-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-deep-300" />
          <input
            type="password"
            required
            placeholder="كلمة المرور"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClasses}
          />
        </div>
        {error && (
          <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-2.5 text-sm font-semibold text-red-600">
            {error}
          </div>
        )}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-gradient-to-l from-deep-600 to-deep-500 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-deep-600/25 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:translate-y-0"
        >
          {busy ? "جارٍ الدخول..." : "تسجيل الدخول"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm font-semibold text-deep-700">
        ليس لديك حساب؟{" "}
        <Link to="/register" className="text-deep-500 hover:text-deep-600 underline underline-offset-4">
          أنشئ حساباً جديداً
        </Link>
      </p>
    </AuthShell>
  );
}

export function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password.length < 6) {
      setError("كلمة المرور يجب أن تكون ٦ أحرف على الأقل");
      return;
    }
    setBusy(true);
    const { data, error: err } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    if (err) {
      setBusy(false);
      setError(
        err.message.includes("already registered")
          ? "هذا البريد مسجّل مسبقاً، جرّب تسجيل الدخول"
          : "تعذر إنشاء الحساب، حاول مرة أخرى",
      );
      return;
    }
    // create profile row
    if (data.user) {
      await supabase.from("profiles").insert({
        id: data.user.id,
        full_name: fullName,
      });
    }
    setBusy(false);
    navigate("/setup", { state: { email } });
  };

  return (
    <AuthShell title="أنشئ حسابك" subtitle="دقيقة واحدة وتصبح جاهزاً للبدء">
      <CloudNotice />
      <form onSubmit={submit} className="mt-5 space-y-4">
        <div className="relative">
          <UserIcon className="absolute right-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-deep-300" />
          <input
            type="text"
            required
            placeholder="الاسم الكامل"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputClasses}
          />
        </div>
        <div className="relative">
          <Mail className="absolute right-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-deep-300" />
          <input
            type="email"
            required
            dir="ltr"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`${inputClasses} text-right`}
          />
        </div>
        <div className="relative">
          <Lock className="absolute right-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-deep-300" />
          <input
            type="password"
            required
            placeholder="كلمة المرور (٦ أحرف على الأقل)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClasses}
          />
        </div>
        {error && (
          <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-2.5 text-sm font-semibold text-red-600">
            {error}
          </div>
        )}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-gradient-to-l from-deep-600 to-deep-500 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-deep-600/25 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:translate-y-0"
        >
          {busy ? "جارٍ الإنشاء..." : "إنشاء الحساب"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm font-semibold text-deep-700">
        لديك حساب بالفعل؟{" "}
        <Link to="/login" className="text-deep-500 hover:text-deep-600 underline underline-offset-4">
          سجّل دخولك
        </Link>
      </p>
    </AuthShell>
  );
}
