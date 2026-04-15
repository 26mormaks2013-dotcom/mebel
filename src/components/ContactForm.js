import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.17, 0.67, 0.83, 0.67] }}
          className="font-serif text-4xl md:text-6xl text-center mb-16"
        >
          Зв'язатися з нами
        </motion.h2>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <input
                type="text"
                placeholder="Ваше ім'я"
                required
                className="w-full bg-premium-dark/60 border border-premium-light/20 rounded-lg px-6 py-4 outline-none focus:border-premium-gold transition-colors"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <input
                type="tel"
                placeholder="Телефон"
                required
                className="w-full bg-premium-dark/60 border border-premium-light/20 rounded-lg px-6 py-4 outline-none focus:border-premium-gold transition-colors"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <textarea
                placeholder="Повідомлення"
                rows="4"
                className="w-full bg-premium-dark/60 border border-premium-light/20 rounded-lg px-6 py-4 outline-none focus:border-premium-gold transition-colors resize-none"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-col md:flex-row gap-4"
            >
              <motion.button
                type="submit"
                className="flex-1 bg-premium-gold text-premium-dark font-semibold py-4 rounded-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Відправити заявку
              </motion.button>

              <a 
                href="https://wa.me/380XXXXXXXXX" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 bg-green-600 text-white font-semibold py-4 rounded-lg text-center"
              >
                WhatsApp
              </a>

              <a 
                href="https://t.me/username" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 bg-blue-500 text-white font-semibold py-4 rounded-lg text-center"
              >
                Telegram
              </a>
            </motion.div>
          </form>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <h3 className="font-serif text-3xl text-premium-gold mb-4">Дякуємо!</h3>
            <p className="text-premium-light/70">Ми зв'яжемося з Вами найближчим часом</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ContactForm;