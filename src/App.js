import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import FurnitureCard from './components/FurnitureCard';
import MaterialShowcase from './components/MaterialShowcase';
import ContactForm from './components/ContactForm';
import useMousePosition from './hooks/useMousePosition';

const App = () => {
  const [catalog, setCatalog] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const { x, y } = useMousePosition();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();

  const parallaxY = useTransform(scrollYProgress, [0, 0.5], [0, -150]);

  useEffect(() => {
    fetch('/api/catalog')
      .then(res => res.json())
      .then(data => setCatalog(data.items || data))
      .catch(err => console.log('Using static data'));
  }, []);

  const categories = [
    { id: 'all', name: 'Всі' },
    { id: 'kitchen', name: 'Кухні' },
    { id: 'living', name: 'Вітальні' },
    { id: 'bedroom', name: 'Спальні' },
    { id: 'office', name: 'Офіси' }
  ];

  const filteredCatalog = activeCategory === 'all' 
    ? catalog 
    : catalog.filter(item => item.category === activeCategory);

  return (
    <div className="relative min-h-screen">
      {/* Dynamic Cursor Background */}
      <motion.div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(200, 170, 110, 0.06), transparent 40%)`
        }}
      />
      
      <div className="fixed inset-0 noise-bg z-10" />

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen overflow-hidden">
        <motion.div 
          style={{ y: parallaxY }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920" 
            alt="Premium Kitchen"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-premium-dark/80 via-premium-dark/50 to-premium-dark" />
        </motion.div>

        <div className="relative z-20 h-full flex flex-col justify-center items-center px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.17, 0.67, 0.83, 0.67], delay: 0.3 }}
            className="text-center max-w-5xl"
          >
            <motion.h1 
              className="font-serif text-6xl md:text-8xl lg:text-9xl text-shadow mb-6"
              initial={{ clipPath: 'inset(0 0 100% 0)' }}
              animate={{ clipPath: 'inset(0 0 0% 0)' }}
              transition={{ duration: 1.5, ease: [0.17, 0.67, 0.83, 0.67], delay: 0.5 }}
            >
              MEBEL ZHYTOMYR
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-premium-light/80 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
            >
              Ексклюзивні меблі з натурального дерева. Ручна робота.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Catalog Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.17, 0.67, 0.83, 0.67] }}
          className="font-serif text-4xl md:text-6xl text-center mb-16"
        >
          Каталог
        </motion.h2>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                activeCategory === category.id 
                  ? 'bg-premium-gold text-premium-dark' 
                  : 'bg-premium-dark/50 border border-premium-light/20'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </div>

        {/* Catalog Grid */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredCatalog.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ 
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                  delay: index * 0.1
                }}
              >
                <FurnitureCard {...item} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Material Showcase */}
      <MaterialShowcase />

      {/* Contact Form */}
      <ContactForm />

      {/* Admin Link */}
      <div className="fixed bottom-4 right-4 opacity-0 hover:opacity-100 z-50">
        <a href="/admin" className="text-xs text-premium-light/20">Admin</a>
      </div>
    </div>
  );
};

export default App;