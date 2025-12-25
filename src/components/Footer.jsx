import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiClock } from "react-icons/fi";
import { useLanguage } from "../Contexts/languageContext";

export default function Footer() {
  const { lang } = useLanguage();

  const navLinks =
    lang === "ar"
      ? [
          { name: "الرئيسية", href: "#" },
          { name: "الخدمات الطبية", href: "#services" },
          { name: "التخصصات", href: "#specialite" },
          { name: "اتصل بنا", href: "#contact" },
        ]
      : [
          { name: "Accueil", href: "#" },
          { name: "Nos Services", href: "#services" },
          { name: "Nos Spécialités", href: "#specialite" },
          { name: "Contactez-nous", href: "#contact" },
        ];

  return (
    <footer className="bg-gray-950 text-gray-300 pt-20 pb-8 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
        
        {/* Brand/About Section */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white flex flex-col">
            <span className="text-teal-500 text-sm uppercase tracking-widest mb-1">Neurologue Sétif</span>
            {lang === "fr" ? "Dr. Ahmed Jalel Alsabbagh" : "الدكتور الصباغ أحمد جلال"}
          </h2>
          <p className="text-gray-400 leading-relaxed">
            {lang === "fr"
              ? "Cabinet spécialisé en neurologie et explorations fonctionnelles (EEG, EMG, PSG) à Sétif. Diagnostic précis et soins personnalisés pour l'épilepsie et la migraine."
              : "عيادة متخصصة في أمراض الأعصاب والفحوصات الوظيفية (EEG, EMG, PSG) في سطيف. تشخيص دقيق ورعاية مخصصة للصرع والشقيقة."}
          </p>
        </div>

        {/* Contact Info - Semantic Address */}
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-white border-b border-teal-500/30 pb-2 w-fit">
            {lang === "fr" ? "Contact & Accès" : "التواصل والوصول"}
          </h3>
          <address className="not-italic space-y-4">
            <div className="flex items-start gap-4 group">
              <FiMapPin className="text-teal-500 w-6 h-6 mt-1 flex-shrink-0" />
              <p className="group-hover:text-white transition-colors">
                {lang === "fr" 
                  ? "Cité 750 Logts, Bâtiment B19, No 223, Sétif, Algérie" 
                  : "حي 750 سكن، عمارة B19، رقم 223، سطيف، الجزائر"}
              </p>
            </div>
            <div className="flex items-center gap-4 group">
              <FiPhone className="text-teal-500 w-6 h-6 flex-shrink-0" />
              <a href="tel:+213770289001" className="text-lg font-semibold text-white hover:text-teal-400 transition-colors">
                +213 770 28 90 01
              </a>
            </div>
          </address>
        </div>

        {/* Quick Links with SEO titles */}
        <div className={`space-y-6 ${lang === "ar" ? "text-right" : ""}`}>
          <h3 className="text-xl font-semibold text-white border-b border-teal-500/30 pb-2 w-fit ml-auto md:ml-0">
            {lang === "fr" ? "Explorer" : "استكشاف"}
          </h3>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  title={link.name}
                  className="hover:text-teal-400 transition-all flex items-center gap-2"
                >
                  <span className="text-teal-500">›</span> {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Copyright & Dev - Enhanced for local SEO */}
      <div className="mt-20 border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center text-gray-500 text-sm">
        <div>
          © {new Date().getFullYear()} <strong>Dr. Alsabbagh Neurologie Sétif</strong>. 
          {lang === "fr" ? " Tous droits réservés." : " جميع الحقوق محفوظة."}
        </div>
        
        <div className="flex items-center gap-2">
          <span>{lang === "fr" ? "Conçu par" : "تصميم"}</span>
          <a
            href="https://louaialsabbagh.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-teal-500 font-medium transition-colors border-b border-gray-700 hover:border-teal-500"
          >
            Louai Alsabbagh
          </a>
        </div>
      </div>
    </footer>
  );
}