import { motion } from "framer-motion";
import { useLanguage } from "../Contexts/languageContext";

import eegBabyImg from "../assets/eeg-bebe.jpg";
import eegKidImg from "../assets/eeg-enfant.jpg";
import eegAdultImg from "../assets/eeg-adulte.jpg";
import emgImg from "../assets/emg.jpg";
import psgImg from "../assets/psg.jpg";
import consultationImg from "../assets/consultation.jpg";

export default function ConsultationsAll() {
  const { lang } = useLanguage();

  const services = [
    {
      title: { fr: "Consultation Neurologique", ar: "استشارة في طب الأعصاب" },
      desc: {
        fr: "Expertise neurologique à Sétif pour migraine, épilepsie et douleurs neuropathiques.",
        ar: "خبرة في طب الأعصاب في سطيف لعلاج الشقيقة والصرع وآلام الأعصاب.",
      },
      img: consultationImg,
      keywords: "Neurologist consultation Sétif, Cabinet neurologie"
    },
    {
      title: { fr: "EEG – Nourrissons", ar: "تخطيط الدماغ – الرضع" },
      desc: {
        fr: "Électroencéphalogramme pédiatrique pour nourrissons. Diagnostic précoce à Sétif.",
        ar: "تخطيط كهربية الدماغ للأطفال الرضع. تشخيص مبكر في سطيف.",
      },
      img: eegBabyImg,
      keywords: "EEG nourrisson Sétif, pediatric EEG"
    },
    {
      title: { fr: "EEG – Enfants", ar: "تخطيط الدماغ – الأطفال" },
      desc: {
        fr: "Examen EEG complet pour enfants visant à identifier les troubles épileptiques.",
        ar: "فحص EEG شامل للأطفال لتحديد اضطرابات الصرع.",
      },
      img: eegKidImg,
      keywords: "EEG enfant Sétif, epilepsy child"
    },
    {
      title: { fr: "EEG – Adultes", ar: "تخطيط الدماغ – البالغين" },
      desc: {
        fr: "Analyse de l'activité cérébrale (Électroencéphalogramme) pour adultes et seniors.",
        ar: "تحليل النشاط العصبي (تخطيط الدماغ) للبالغين وكبار السن.",
      },
      img: eegAdultImg,
      keywords: "EEG adulte Sétif, brain wave test"
    },
    {
      title: { fr: "EMG (Électromyographie)", ar: "تخطيط العضلات (EMG)" },
      desc: {
        fr: "Examen des nerfs et muscles (EMG) pour diagnostiquer les paralysies et douleurs.",
        ar: "فحص الأعصاب والعضلات (EMG) لتشخيص الشلل والآلام.",
      },
      img: emgImg,
      keywords: "EMG Sétif, Electromyographie Algérie"
    },
    {
      title: { fr: "PSG – Polysomnographie", ar: "تخطيط النوم (PSG)" },
      desc: {
        fr: "Étude complète du sommeil (Polysomnographie) pour apnée et insomnie à Sétif.",
        ar: "دراسة شاملة للنوم (PSG) لعلاج انقطاع النفس والأرق في سطيف.",
      },
      img: psgImg,
      keywords: "PSG Sétif, sleep study polysomnography"
    },
  ];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-24 px-4 sm:px-6 lg:px-16 bg-gradient-to-br from-[#E0F7FA] via-white to-[#E8F5E9] overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto text-center mb-16">
        <motion.h2
          id="services-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 ${lang === "ar" ? "font-arabic" : ""}`}
        >
          {lang === "fr" ? "Examens & " : "الفحوصات و"}
          <span className="text-teal-500">{lang === "fr" ? "Explorations" : "الخدمات"}</span>
        </motion.h2>
        <motion.p
          className={`text-gray-800 text-sm sm:text-base md:text-lg mt-4 max-w-2xl mx-auto ${lang === "ar" ? "font-arabic" : ""}`}
        >
          {lang === "fr"
            ? "Plateau technique moderne à Sétif pour EEG, EMG et Polysomnographie."
            : "تجهيزات تقنية حديثة في سطيف لتخطيط الدماغ، العضلات، ودراسة النوم."}
        </motion.p>
      </div>

      <div className="grid gap-6 sm:gap-8 md:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {services.map((service, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 h-[300px] sm:h-[350px] cursor-pointer group bg-white"
          >
            <img
              src={service.img}
              alt={`${service.title.fr} - ${service.keywords}`}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 text-white">
              <h3 className={`text-lg sm:text-xl md:text-2xl font-bold mb-2 ${lang === "ar" ? "font-arabic text-right" : "text-left"}`}>
                {lang === "fr" ? service.title.fr : service.title.ar}
              </h3>

              <p className={`text-xs sm:text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${lang === "ar" ? "font-arabic text-right" : "text-left"}`}>
                {lang === "fr" ? service.desc.fr : service.desc.ar}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}