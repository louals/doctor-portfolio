import { motion } from "framer-motion";
import { useLanguage } from "../Contexts/languageContext";
import muscleImg from "../assets/maladie_musculaire.jpeg";
import epilepsyImg from "../assets/epilepsy.jpg";
import spineImg from "../assets/douleurs.jpg";
import migraineImg from "../assets/migraine.jpg";
import sleepImg from "../assets/troubles.jpg";
import anxietyImg from "../assets/anxiete.jpg";

export default function Specialites() {
  const { lang } = useLanguage();

  const specialites = [
    { 
      img: muscleImg, 
      fr: "Maladies musculaires", 
      ar: "أمراض العضلات", 
      en: "Muscular Diseases",
      slug: "muscle-diseases-setif" 
    },
    { 
      img: epilepsyImg, 
      fr: "Épilepsie et Paralysie", 
      ar: "صرع - الشلل", 
      en: "Epilepsy and Paralysis",
      slug: "epilepsy-treatment-setif" 
    },
    { 
      img: spineImg, 
      fr: "Douleurs de la colonne vertébrale", 
      ar: "أوجاع العمود الفقري", 
      en: "Spinal and Back Pain",
      slug: "back-pain-neurologist" 
    },
    { 
      img: migraineImg, 
      fr: "Migraine et maux de tête", 
      ar: "الشقيقة وأوجاع الرأس", 
      en: "Migraine and Headaches",
      slug: "migraine-specialist-setif" 
    },
    { 
      img: sleepImg, 
      fr: "Troubles du sommeil (PSG)", 
      ar: "اضطرابات النوم", 
      en: "Sleep Disorders",
      slug: "sleep-study-psg" 
    },
    { 
      img: anxietyImg, 
      fr: "Anxiété et Stress", 
      ar: "القلق", 
      en: "Anxiety and Stress",
      slug: "anxiety-neurologist" 
    },
  ];

  return (
    <section
      id="specialite"
      aria-labelledby="specialite-title"
      className="py-24 bg-gradient-to-b from-white to-[#E0F7FA] px-4 sm:px-6 lg:px-16 overflow-x-hidden"
    >
      {/* Hidden Text for SEO indexing across all languages */}
      <div className="sr-only">
        <h2>Neurology Specialties in Sétif - Dr. Alsabbagh</h2>
        <p>Specializing in EMG, EEG, Migraine treatment, Epilepsy, and Sleep disorders in Algeria.</p>
      </div>

      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          id="specialite-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 mb-4"
        >
          {lang === "fr" ? "Nos " : "تخصصاتنا "}
          <span className="text-teal-500">{lang === "fr" ? "Spécialités" : "التخصصات"}</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-gray-600 text-sm sm:text-base md:text-lg mb-12 px-2 sm:px-0"
        >
          {lang === "fr"
            ? "Expertise neurologique à Sétif pour le traitement de l'épilepsie, la migraine et les troubles du sommeil."
            : "رعاية عصبية متخصصة في سطيف لعلاج الصرع والشقيقة واضطرابات النوم."}
        </motion.p>

        <div className="grid gap-6 sm:gap-8 md:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {specialites.map((s, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="relative rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer h-72 sm:h-80 md:h-96 group"
            >
              <img
                src={s.img}
                alt={`${s.fr} - ${s.en} - ${s.ar}`} // Multi-language Alt text
                loading="lazy" // Critical for performance/SEO
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30 opacity-90 group-hover:opacity-70 transition-opacity duration-300"></div>

              <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 text-white z-10">
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 text-center">
                  {lang === "fr" ? s.fr : s.ar}
                </h3>
                {/* Visual indicator for crawlers that this is a specific service */}
                <span className="sr-only">{s.en} specialist in Sétif</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}