import { motion } from 'framer-motion';
import type { SortFrame } from '../../algorithms/sorting/bubbleSort';
import './ArrayVisualizer.css';

interface Props {
  frame: SortFrame | null;
}

export const ArrayVisualizer = ({ frame }: Props) => {
  if (!frame) return <div className="array-container">Initializing...</div>;

  const { array, comparingIndices, swappingIndices, isSorted } = frame;

  return (
    <div className="array-container">
      {array.map((item, index) => {
        const isComparing = comparingIndices.includes(index);
        const isSwapping = swappingIndices.includes(index);
        
        let color = '#3b82f6'; // Default (Blue)
        if (isSorted) color = '#22c55e'; // Green
        else if (isSwapping) color = '#ef4444'; // Red
        else if (isComparing) color = '#f59e0b'; // Amber

        return (
          <motion.div
            key={item.id} // Important: use stable ID so Framer Motion tracks movement!
            layout
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="array-bar"
            style={{ 
              height: `${item.value * 2}%`, 
              backgroundColor: color,
            }}
          >
            <span className="array-value">{item.value}</span>
          </motion.div>
        );
      })}
    </div>
  );
};
