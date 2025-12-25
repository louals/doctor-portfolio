import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import heroImage from "../assets/hero-bg.jpg";
import { useLanguage } from "../Contexts/languageContext";

export default function Hero() {
  const { lang } = useLanguage();

  const text = {
    doctorName: {
      fr: "Docteur Alsabbagh Ahmed Jalel",
      ar: "الدكتور الصباغ أحمد جلال",
    },
    title: {
      // SEO CRITICAL: Included 'Sétif' in the main H1 heading
      fr: "Neurologue à Sétif - Cabinet de Neurologie & Explorations Fonctionnelles",
      ar: "طبيب أعصاب في سطيف - عيادة الأمراض العصبية والفحوصات الوظيفية",
    },
    subtitle: {
      fr: "Expertise en EEG (Nourrissons & Adultes), EMG et Polysomnographie (PSG)",
      ar: "تخطيط الدماغ (EEG) - تخطيط العضلات (EMG) - دراسة النوم (PSG)",
    },
    description: {
      fr: "Le cabinet du Dr. Alsabbagh à Sétif propose des diagnostics avancés pour la migraine, l'épilepsie et les troubles du sommeil avec une approche humaine.",
      ar: "تقدم عيادة الدكتور الصباغ في سطيف تشخيصات متقدمة للشقيقة والصرع واضطرابات النوم مع نهج إنساني.",
    },
    ctaServices: { fr: "Nos services", ar: "خدماتنا" },
    ctaMap: { fr: "Localisation & Contact", ar: "الموقع و الاتصال" },
    trustIndicators: {
      fr: ["Neurologue Sétif", "Examens EEG/EMG", "Expertise Médicale"],
      ar: ["طبيب أعصاب سطيف", "فحوصات EEG/EMG", "خبرة طبية"],
    },
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 lg:px-16 py-24 sm:py-28 bg-white overflow-hidden">
      
      {/* SEO Background optimization: Added alt-like text to the section for crawlers */}
      <span className="sr-only">Cabinet de Neurologie Dr Alsabbagh Ahmed Jalel Sétif Algeria</span>

      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${heroImage})` }}
        role="img"
        aria-label="Neurology Clinic Background"
      />

      <div className="absolute inset-0 bg-black/60 z-5" />

      <motion.div
        className="relative z-10 max-w-3xl sm:max-w-4xl flex flex-col items-center text-center gap-4 sm:gap-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Doctor Name - Semantic H2 */}
        <motion.h2
          className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-wide mb-2 font-playfair break-words"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {lang === "fr" ? text.doctorName.fr : text.doctorName.ar}
        </motion.h2>

        {/* SEO POWER: Main H1 Heading */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold leading-tight text-white break-words">
            {lang === "fr" ? text.title.fr : text.title.ar}
          </h1>
          <p className="text-teal-300 text-sm sm:text-base md:text-lg mt-3 font-semibold px-2 sm:px-0 break-words uppercase tracking-wider">
            {lang === "fr" ? text.subtitle.fr : text.subtitle.ar}
          </p>
        </motion.div>

        <motion.p
          className="text-white/90 text-sm sm:text-base md:text-lg max-w-xl sm:max-w-2xl leading-relaxed font-light px-2 sm:px-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {lang === "fr" ? text.description.fr : text.description.ar}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 w-full justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <motion.a
            href="#services"
            whileHover={{ scale: 1.05 }}
            className="bg-teal-500 hover:bg-teal-400 text-white px-8 py-3 rounded-full font-bold shadow-lg flex items-center gap-3 justify-center"
          >
            <CalendarDays size={20} />
            {lang === "fr" ? text.ctaServices.fr : text.ctaServices.ar}
          </motion.a>

          <motion.a
            href="#map"
            whileHover={{ scale: 1.05 }}
            className="backdrop-blur-md border border-white/40 text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-blue-900 transition-all flex items-center gap-3 justify-center"
          >
            <MapPin size={20} />
            {lang === "fr" ? text.ctaMap.fr : text.ctaMap.ar}
          </motion.a>
        </motion.div>

        {/* Local SEO Trust Badges */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          {(lang === "fr" ? text.trustIndicators.fr : text.trustIndicators.ar).map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 backdrop-blur-md rounded-full text-white text-xs sm:text-sm"
            >
              <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></div>
              {item}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}