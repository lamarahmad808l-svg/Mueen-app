import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Droplets,
  BarChart3,
  Sparkles,
  MessageCircle,
  Gauge,
  Target,
  ShieldCheck,
  ArrowLeft,
  Wifi,
  Leaf,
} from "lucide-react";
import { Logo, WaveDivider, PremiumCard } from "@/components/ui";

const features = [
  {
    icon: Gauge,
    title: "مراقبة لحظية للخزان",
    body: "تابع مستوى المياه في خزانك في أي لحظة، مع تنبيهات ذكية قبل النفاد.",
  },
  {
    icon: BarChart3,
    title: "تحليلات استهلاك دقيقة",
    body: "رسوم بيانية واضحة تُظهر أنماط استهلاكك اليومية والأسبوعية والشهرية.",
  },
  {
    icon: MessageCircle,
    title: "مساعد ذكي بالعربية",
    body: "اسأل معين عن أي شيء: كيف توفّر المياه، متى تملأ الخزان، ونصائح مخصّصة لبيتك.",
  },
  {
    icon: Target,
    title: "أهداف توفير تحفيزية",
    body: "حدّد هدفاً يومياً لبيتك وتابع تقدّمك نحو استهلاك أكثر وعياً.",
  },
  {
    icon: Wifi,
    title: "يدعم أجهزة الحساسات",
    body: "اربط حسّاس مستوى بسيطاً ليقرأ معين البيانات تلقائياً دون إدخال يدوي.",
  },
  {
    icon: ShieldCheck,
    title: "خصوصية كاملة",
    body: "بيانات بيتك ملك لك وحدك، محمية ومشفّرة ولا يطّلع عليها أحد غيرك.",
  },
];

const steps = [
  {
    num: "١",
    title: "أنشئ حسابك",
    body: "سجّل في أقل من دقيقة بأبرقك الإلكتروني فقط.",
  },
  {
    num: "٢",
    title: "أعدّ بيتك",
    body: "أخبرنا عن منزلك: عدد الأفراد وسعة الخزان والبلدية.",
  },
  {
    num: "٣",
    title: "ابدأ التوفير",
    body: "تابع الاستهلاك واحصل على نصائح ذكية تناسب بيتك.",
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-deep-50 via-white to-sand-100 overflow-x-hidden">
      {/* Navbar */}
      <header className="fixed top-0 inset-x-0 z-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="glass mt-4 rounded-2xl shadow-lg shadow-deep-900/5">
            <div className="flex items-center justify-between px-5 py-3">
              <Logo size="sm" />
              <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-deep-800">
                <a href="#features" className="hover:text-deep-500 transition-colors">
                  المزايا
                </a>
                <a href="#how" className="hover:text-deep-500 transition-colors">
                  كيف يعمل
                </a>
              </nav>
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-bold text-deep-700 hover:text-deep-500 transition-colors"
                >
                  دخول
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2 rounded-xl bg-deep-600 text-white text-sm font-bold shadow-md shadow-deep-600/25 hover:bg-deep-700 hover:shadow-lg hover:shadow-deep-600/30 hover:-translate-y-0.5 transition-all"
                >
                  ابدأ مجاناً
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-40 pb-24 md:pt-48 md:pb-32">
        {/* ambient droplets */}
        <Droplets className="float-soft absolute top-40 right-[8%] h-10 w-10 text-deep-200 hidden lg:block" aria-hidden />
        <Droplets className="float-soft absolute top-72 left-[12%] h-7 w-7 text-mint-300 hidden lg:block" style={{ animationDelay: "1.4s" }} aria-hidden />
        <Droplets className="float-soft absolute top-96 right-[20%] h-6 w-6 text-deep-300 hidden lg:block" style={{ animationDelay: "2.6s" }} aria-hidden />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-deep-200 bg-white/70 px-4 py-1.5 text-xs font-bold text-deep-700 shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-mint-500" />
            صُمم للبيوت الأردنية خصيصاً
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-4xl sm:text-6xl md:text-7xl font-extrabold leading-[1.2] text-deep-950"
          >
            كل قطرة
            <span className="relative mx-3 inline-block text-transparent bg-clip-text bg-gradient-to-l from-deep-500 via-deep-600 to-mint-500">
              تستحق
              <svg
                viewBox="0 0 120 12"
                className="absolute -bottom-1 right-0 w-full h-2.5 text-mint-400/70"
                aria-hidden
              >
                <path
                  d="M2,8 Q30,2 60,7 T118,6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            أن تُحسب
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-tajawal mx-auto mt-6 max-w-2xl text-lg md:text-xl leading-relaxed text-deep-800/80"
          >
            معين هو مساعدك الذكي لإدارة مياه منزلك: يراقب الخزان، يحلل الاستهلاك،
            ويجيب على أسئلتك — كل هذا بلغتك وبسيط وواضح.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/register"
              className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-deep-600 to-deep-500 px-8 py-4 text-base font-bold text-white shadow-xl shadow-deep-600/30 hover:shadow-2xl hover:shadow-deep-600/40 hover:-translate-y-0.5 transition-all"
            >
              ابدأ رحلتك مع المياه
              <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
            </Link>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-2xl border border-deep-200 bg-white/80 px-8 py-4 text-base font-bold text-deep-800 hover:border-deep-300 hover:bg-white transition-all"
            >
              كيف يعمل معين؟
            </a>
          </motion.div>

          {/* Hero tank visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="relative mx-auto mt-20 max-w-3xl"
          >
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-deep-100 via-transparent to-mint-300/20 blur-2xl" aria-hidden />
            <div className="glass relative rounded-[2.5rem] p-6 md:p-10 shadow-2xl shadow-deep-900/10">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
                <div className="sm:col-span-1 flex justify-center">
                  <div className="relative">
                    <div className="w-32 h-52 md:w-36 md:h-60">
                      <div className="relative h-full overflow-hidden rounded-3xl bg-deep-50 border-2 border-deep-100 shadow-inner">
                        <div className="absolute bottom-0 inset-x-0 h-[68%] bg-gradient-to-t from-deep-600 via-deep-500 to-deep-400">
                          <div className="absolute -top-3 inset-x-0 h-6 slosh">
                            <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="w-full h-full">
                              <path d="M0,10 Q25,0 50,10 T100,10 T150,10 T200,10 V20 H0 Z" fill="#0ea5e9" />
                            </svg>
                          </div>
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-3xl font-extrabold text-deep-950">68%</span>
                        </div>
                      </div>
                    </div>
                    {/* ripples */}
                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 h-3 w-24 rounded-full bg-deep-300/40 ripple" aria-hidden />
                  </div>
                </div>
                <div className="sm:col-span-2 text-right space-y-4">
                  <div className="text-xs font-bold text-mint-600 tracking-wide">نظرة على لوحة معين</div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white/80 border border-deep-100 p-4 text-right">
                      <div className="text-2xl font-extrabold text-deep-900">١٤٢ لتر</div>
                      <div className="text-xs font-semibold text-deep-500 mt-1">استهلاك اليوم</div>
                    </div>
                    <div className="rounded-2xl bg-white/80 border border-deep-100 p-4 text-right">
                      <div className="text-2xl font-extrabold text-mint-600">١٨٪ −</div>
                      <div className="text-xs font-semibold text-deep-500 mt-1">مقارنة بالأسبوع الماضي</div>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-deep-900/95 p-4 text-right shadow-lg">
                    <div className="flex items-center gap-2 text-deep-300 text-[11px] font-bold">
                      <Sparkles className="h-3.5 w-3.5 text-mint-300" />
                      معين يقترح
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/90">
                      استهلاكك اليوم أقل من هدفك بـ ٨ لترات — أحسنت! يمكنك تبريد
                      الغسيل مساءً لتوفير المزيد.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <WaveDivider />

      {/* Features */}
      <section id="features" className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-extrabold tracking-widest text-mint-600">
              المزايا
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-deep-950 leading-[1.25]">
              كل ما يحتاجه بيتك لإدارة مياه أذكى
            </h2>
            <p className="font-tajawal mt-4 text-deep-800/70 text-lg">
              مصمم ليكون بسيطاً في الظاهر، وذكياً في التفاصيل.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <PremiumCard key={f.title} delay={i * 0.06} className="p-7 group hover:shadow-2xl hover:shadow-deep-500/10 transition-shadow duration-300">
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-deep-50 to-deep-100 border border-deep-100 flex items-center justify-center group-hover:from-deep-500 group-hover:to-deep-700 transition-all duration-300">
                  <f.icon className="h-6 w-6 text-deep-600 group-hover:text-white transition-colors duration-300" strokeWidth={1.8} />
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-deep-950">{f.title}</h3>
                <p className="font-tajawal mt-2 leading-relaxed text-deep-800/70">{f.body}</p>
              </PremiumCard>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="relative py-16 md:py-24 bg-gradient-to-b from-deep-50/60 to-transparent">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-extrabold tracking-widest text-mint-600">
              الخطوات
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-deep-950 leading-[1.25]">
              ثلاث خطوات فقط
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-8 inset-x-16 border-t-2 border-dashed border-deep-200" aria-hidden />
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative text-center px-4"
              >
                <div className="relative z-10 mx-auto h-16 w-16 rounded-full bg-gradient-to-br from-deep-500 to-deep-700 shadow-lg shadow-deep-600/30 flex items-center justify-center text-2xl font-extrabold text-white">
                  {s.num}
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-deep-950">{s.title}</h3>
                <p className="font-tajawal mt-2 text-deep-800/70 leading-relaxed">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-deep-800 via-deep-700 to-deep-900 p-10 md:p-16 text-center shadow-2xl shadow-deep-900/30"
        >
          <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-mint-400/20 blur-3xl" aria-hidden />
          <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-deep-400/25 blur-3xl" aria-hidden />
          <Leaf className="float-soft absolute top-8 right-8 h-8 w-8 text-mint-300/60" aria-hidden />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-[1.25]">
              جاهز تصبح أذكى في استهلاك المياه؟
            </h2>
            <p className="font-tajawal mt-4 text-lg text-deep-100/85">
              انضم إلى معين اليوم — مجاناً، وبدون أي تعقيد.
            </p>
            <Link
              to="/register"
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-10 py-4 text-base font-extrabold text-deep-800 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all"
            >
              أنشئ حسابك الآن
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-deep-100 bg-white/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <Logo size="sm" />
          <p className="font-tajawal text-sm text-deep-800/60">
            صُنع بعناية للأسر الأردنية — كل قطرة تحسب
          </p>
          <div className="flex items-center gap-6 text-sm font-semibold text-deep-700">
            <Link to="/login" className="hover:text-deep-500 transition-colors">دخول</Link>
            <Link to="/register" className="hover:text-deep-500 transition-colors">تسجيل</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
