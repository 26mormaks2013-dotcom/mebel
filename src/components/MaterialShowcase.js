import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const materials = [
  {
    id: 1,
    name: "Дуб",
    hardness: 85,
    durability: 90,
    color: "#A67B5B",
    description: "Надійний та стійкий, класичний вибір для меблів. Має красиву природну текстуру та високу стійкість до зносу."
  },
  {
    id: 2,
    name: "Ясен",
    hardness: 72,
    durability: 82,
    color: "#D2B48C",
    description: "Легка текстура, високий рівень еластичності. Ідеально підходить для гнутих елементів меблів."
  },
  {
    id: 3,
    name: "Горіх",
    hardness: 92,
    durability: 95,
    color: "#5C4033",
    description: "Преміум матеріал, вишукані темні відтінки. Найбільш міцний та довговічний з усіх порід дерева."
  }
];

const MaterialShowcase = () => {
  const [activeMaterial, setActiveMaterial] = useState(null);

  return (
    <section className="py-24 px-6 bg-premium-dark/50">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.17, 0.67, 0.83, 0.67] }}
          className="font-serif text-4xl md:text-6xl text-center mb-16"
        >
          Матеріали
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {materials.map((material) => (
            <motion.div
              key={material.id}
              onMouseEnter={() => setActiveMaterial(material.id)}
              onMouseLeave={() => setActiveMaterial(null)}
              className="relative cursor-pointer"
              whileHover={{ y: -12, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <motion.div 
                className="rounded-xl overflow-hidden border border-premium-light/10"
                style={{ backgroundColor: material.color }}
                animate={{
                  boxShadow: activeMaterial === material.id 
                    ? `0 0 60px ${material.color}40` 
                    : '0 0 0px transparent'
                }}
              >
                <div className="h-48 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-premium-dark/80 via-transparent" />
                </div>
                
                <div className="p-6 bg-premium-dark/90">
                  <h3 className="font-serif text-2xl mb-3">{material.name}</h3>
                  
                  <AnimatePresence>
                    {activeMaterial === material.id && (
                      <motion.p 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-premium-light/70 text-sm mb-4"
                      >
                        {material.description}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Твердість</span>
                      <span className="text-premium-gold">{material.hardness}%</span>
                    </div>
                    <div className="h-1 bg-premium-light/10 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-premium-gold"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${material.hardness}%` }}
                        transition={{ duration: 1, ease: [0.17, 0.67, 0.83, 0.67], delay: 0.2 }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MaterialShowcase;