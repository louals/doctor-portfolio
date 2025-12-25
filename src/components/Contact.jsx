import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FiSend, FiMail, FiMapPin } from "react-icons/fi";

export default function ContactSection() {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);



  return (
    <section className="py-24 bg-gradient-to-b from-[#E0F7FA] to-white px-6">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-blue-900 mb-6"
        >
          Prendre <span className="text-teal-500">Rendez-vous</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-gray-600 text-lg mb-12"
        >
          Remplissez le formulaire ci-dessous pour nous contacter ou réserver une consultation.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Form */}
          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6 bg-white p-8 rounded-xl shadow-lg"
          >
            <input
              type="text"
              name="name"
              placeholder="Nom complet"
              required
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            <input
              type="email"
              name="email"
              placeholder="Adresse e-mail"
              required
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Téléphone"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            <textarea
              name="message"
              placeholder="Votre message..."
              rows="5"
              required
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSending}
              className="w-full bg-teal-500 text-white py-3 rounded-lg font-medium hover:bg-teal-600 transition-all disabled:opacity-70"
            >
              {isSending ? "Envoi en cours..." : <><FiSend className="inline mr-2" /> Envoyer</>}
            </motion.button>
            {sent && (
              <p className="text-green-600 font-semibold mt-2">
                ✅ Message envoyé avec succès !
              </p>
            )}
          </motion.form>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4 bg-white p-6 rounded-xl shadow-lg">
              <FiMail className="text-teal-500 w-6 h-6" />
              <a href="mailto:cabinet.neuro.setif@gmail.com" className="text-gray-700">
                cabinet.neuro.setif@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-4 bg-white p-6 rounded-xl shadow-lg">
              <FiMapPin className="text-teal-500 w-6 h-6" />
              <p className="text-gray-700">Rue de la Liberté, Sétif, Algérie</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
