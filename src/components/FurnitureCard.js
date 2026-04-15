import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FurnitureCard = ({ title, price, material, images, dimensions }) => {
  const [hovered, setHovered] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    const card = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - card.left;
    const y = e.clientY - card.top;
    
    const centerX = card.width / 2;
    const centerY = card.height / 2;
    
    setRotateX((y - centerY) / 10);
    setRotateY((centerX - x) / 10);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setHovered(false);
  };

  return (
    <motion.div
      className="relative bg-premium-dark/60 rounded-xl overflow-hidden border border-premium-light/10 group"
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: 1000,
        transformStyle: 'preserve-3d',
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: 'transform 0.1s ease-out'
      }}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="relative h-64 overflow-hidden">
        <motion.img 
          src={images[0]} 
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
          animate={{ opacity: hovered ? 0 : 1 }}
          transition={{ duration: 0.4, ease: [0.17, 0.67, 0.83, 0.67] }}
        />
        <motion.img 
          src={images[1]} 
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.4, ease: [0.17, 0.67, 0.83, 0.67] }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-premium-dark via-transparent to-transparent opacity-70" />
      </div>

      <div className="p-6" style={{ transform: 'translateZ(20px)' }}>
        <h3 className="font-serif text-2xl mb-2">{title}</h3>
        <div className="flex justify-between items-center">
          <div>
            <p className="text-premium-gold font-semibold text-lg">{price.toLocaleString()} ₴</p>
            <p className="text-premium-light/60 text-sm">{material}</p>
          </div>
          <motion.button 
            className="bg-premium-gold text-premium-dark px-4 py-2 rounded-lg font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Замовити
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default FurnitureCard;