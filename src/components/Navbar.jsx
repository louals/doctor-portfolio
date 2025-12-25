import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "../assets/doclogo.png";
import { useLanguage } from "../Contexts/languageContext";

export default function Navbar() {
  const { lang, toggleLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // SEO-friendly labels for accessibility
  const navLinks =
    lang === "ar"
      ? [
          { name: "الرئيسية", href: "#", aria: "الصفحة الرئيسية" },
          { name: "الخدمات", href: "#services", aria: "خدمات تخطيط الدماغ والعضلات" },
          { name: "التخصصات", href: "#specialite", aria: "تخصصات طب الأعصاب" },
          { name: "اتصل بنا", href: "#contact", aria: "اتصل بالدكتور الصباغ" },
        ]
      : [
          { name: "Accueil", href: "#", aria: "Page d'accueil" },
          { name: "Services", href: "#services", aria: "Services EEG et EMG Sétif" },
          { name: "Spécialités", href: "#specialite", aria: "Spécialités neurologiques" },
          { name: "Contact", href: "#contact", aria: "Contacter le neurologue" },
        ];

  return (
    <motion.nav
      role="navigation"
      aria-label="Main Navigation"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-8">
        {/* Logo with SEO Alt Text */}
        <motion.div
          className="flex items-center"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <a href="/" aria-label="Dr. Alsabbagh Neurology Home">
            <img 
              src={logo} 
              alt="Dr. Ahmed Jalel Alsabbagh - Neurologist Sétif Logo" 
              className="w-20" 
              title="Dr. Alsabbagh Neurologie"
            />
          </a>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <a
                href={link.href}
                aria-label={link.aria}
                className={`relative font-medium transition-all duration-300 ${
                  scrolled ? "text-gray-700 hover:text-teal-600" : "text-gray-900/90 hover:text-teal-600"
                } group`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-teal-400 to-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Desktop CTA & Language */}
        <div className="hidden lg:flex items-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleLang}
            aria-label="Change Language / Changer la langue"
            className="flex items-center px-4 py-1.5 rounded-full border border-gray-200 text-gray-700 hover:border-teal-400 transition-all duration-300"
          >
            <span className={`text-sm font-bold ${lang === "ar" ? "font-sans" : "font-arabic"}`}>
              {lang === "ar" ? "Français" : "العربية"}
            </span>
          </motion.button>

          {/* Clickable Phone Number (SEO + UX factor) */}
          <motion.a
            href="tel:+213770289001"
            className="flex items-center space-x-2 text-gray-800 font-semibold bg-gray-50 px-4 py-2 rounded-lg hover:bg-teal-50 hover:text-teal-700 transition-colors"
            whileHover={{ scale: 1.05 }}
          >
            <Phone size={16} className="text-teal-500" />
            <span className="text-sm">+213 770 28 90 01</span>
          </motion.a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle Menu"
          className="lg:hidden p-2 text-gray-800"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-gray-700 hover:text-teal-600 font-medium border-b border-gray-50 last:border-0"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-4">
                <button
                  onClick={toggleLang}
                  className="w-full py-3 border border-teal-500 text-teal-600 rounded-lg font-bold"
                >
                  {lang === "ar" ? "Version Française" : "النسخة العربية"}
                </button>
                <a 
                  href="tel:+213770289001" 
                  className="w-full py-3 bg-teal-600 text-white text-center rounded-lg font-bold"
                >
                  Appeler maintenant
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}