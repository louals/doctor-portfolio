import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { useLanguage } from "../Contexts/languageContext";

export default function MapSection() {
  const { lang } = useLanguage();

  const schedule = [
    { dayFr: "Samedi", dayAr: "السبت", hours: "08:30 - 15:00", active: true },
    { dayFr: "Dimanche", dayAr: "الأحد", hours: "08:30 - 15:00", active: true },
    { dayFr: "Lundi", dayAr: "الاثنين", hours: "08:30 - 15:00", active: true },
    { dayFr: "Mardi", dayAr: "الثلاثاء", hours: "08:30 - 15:00", active: true },
    { dayFr: "Mercredi", dayAr: "الأربعاء", hours: "08:30 - 15:00", active: true },
    { dayFr: "Jeudi", dayAr: "الخميس", hours: "Fermé / مغلق", active: false },
    { dayFr: "Vendredi", dayAr: "الجمعة", hours: "Fermé / مغلق", active: false },
  ];

  
  const googleMapsEmbedUrl ="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3219.82321842682!2d5.398549076222637!3d36.19518097242578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12f3159a206c74c7%3A0xb88c49902c9a0b72!2sDr%20Alsabbagh%20Ahmed%20Jalel!5e0!3m2!1sfr!2sca!4v1766695041297!5m2!1sfr!2sca";

  return (
    <section id="contact" className="py-20 sm:py-24 bg-slate-50 px-4 sm:px-6 lg:px-16 border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-900 mb-4"
          >
            {lang === "fr" ? "Localisation & Contact" : "موقع العيادة والتواصل"}
          </motion.h2>
          <div className="h-1.5 w-20 bg-teal-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* MAP COLUMN */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white h-[400px] lg:h-full relative group">
              <iframe
                src={googleMapsEmbedUrl}
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location Dr Alsabbagh"
              ></iframe>
              <a 
                href="https://maps.app.goo.gl/HSizAf3t2X6vipSbA" 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 bg-white text-blue-900 px-4 py-2 rounded-xl shadow-lg font-bold flex items-center gap-2 hover:bg-teal-500 hover:text-white transition-all"
              >
                <ExternalLink size={18} />
                {lang === "fr" ? "Ouvrir dans Maps" : "فتح في الخرائط"}
              </a>
            </div>
          </motion.div>

          {/* CONTACT & HOURS COLUMN */}
          <div className={`flex flex-col gap-8 ${lang === "ar" ? "text-right" : "text-left"}`}>
            
            {/* Contact Details (Address/Phone/Email) */}
            <address className="not-italic space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-teal-100 p-3 rounded-2xl text-teal-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 text-lg">{lang === "fr" ? "Adresse" : "العنوان"}</h4>
                  <p className="text-gray-600 mt-1">
                    {lang === "fr" 
                      ? "Cité 750 Logts, bâtiment B 19, No 223, Sétif, Algérie" 
                      : "حي 750 سكن، عمارة ب 19، رقم 223، سطيف، الجزائر"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-2xl text-blue-600">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 text-lg">{lang === "fr" ? "Téléphone" : "الهاتف"}</h4>
                  <a href="tel:+213770289001" className="text-gray-600 mt-1 block hover:text-teal-500 transition-colors">
                    +213 (0) 770 28 90 01
                  </a>
                </div>
              </div>

              
            </address>

            {/* Schedule Section */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="text-teal-500" size={24} />
                <h4 className="font-bold text-blue-900 text-xl">
                  {lang === "fr" ? "Heures d'ouverture" : "ساعات العمل"}
                </h4>
              </div>

              <div className="space-y-3">
                {schedule.map((item, idx) => (
                  <div 
                    key={idx} 
                    className={`flex justify-between items-center py-2 border-b border-gray-50 last:border-0 ${item.active ? 'text-gray-700' : 'text-gray-400'}`}
                  >
                    <span className="font-medium">{lang === "fr" ? item.dayFr : item.dayAr}</span>
                    <time className={`font-mono ${item.active ? 'text-teal-600' : 'text-red-400'}`}>
                      {item.hours}
                    </time>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}