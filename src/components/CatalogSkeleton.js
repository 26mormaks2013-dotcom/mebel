import React from 'react';
import { motion } from 'framer-motion';

const CatalogSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="bg-premium-dark/60 rounded-xl overflow-hidden border border-premium-light/10"
        >
          <div className="h-64 bg-premium-light/5 animate-pulse" />
          <div className="p-6 space-y-4">
            <div className="h-6 bg-premium-light/5 rounded w-3/4 animate-pulse" />
            <div className="flex justify-between">
              <div className="space-y-2">
                <div className="h-5 bg-premium-light/5 rounded w-24 animate-pulse" />
                <div className="h-4 bg-premium-light/5 rounded w-16 animate-pulse" />
              </div>
              <div className="h-10 bg-premium-light/5 rounded-lg w-24 animate-pulse" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default CatalogSkeleton;