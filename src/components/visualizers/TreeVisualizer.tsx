import React from 'react';
import { motion } from 'framer-motion';
import type { TreeFrame, TreeNode } from '../../algorithms/trees/bstSearch';
import '../../styles/TreeVisualizer.css';

interface Props {
  frame: TreeFrame | null;
}

export const TreeVisualizer = ({ frame }: Props) => {
  if (!frame) return <div className="tree-visualizer-container">Initializing...</div>;

  const { nodes, currentSearchId, pathIds, status, stepDescription } = frame;

  return (
    <div className="tree-visualizer-container">
      <svg className="tree-svg" viewBox="0 0 600 350">
        {/* Edges */}
        {Object.values(nodes).map((node: TreeNode) => {
          return (
            <React.Fragment key={`edges-${node.id}`}>
              {node.leftId && nodes[node.leftId] && (
                <motion.line
                  x1={node.x} y1={node.y}
                  x2={nodes[node.leftId].x} y2={nodes[node.leftId].y}
                  className={`tree-edge ${pathIds.includes(node.id) && pathIds.includes(node.leftId) ? 'active-path' : ''}`}
                  initial={{ strokeDasharray: "5,5", opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                />
              )}
              {node.rightId && nodes[node.rightId] && (
                <motion.line
                  x1={node.x} y1={node.y}
                  x2={nodes[node.rightId].x} y2={nodes[node.rightId].y}
                  className={`tree-edge ${pathIds.includes(node.id) && pathIds.includes(node.rightId) ? 'active-path' : ''}`}
                  initial={{ strokeDasharray: "5,5", opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                />
              )}
            </React.Fragment>
          );
        })}

        {/* Nodes */}
        {Object.values(nodes).map((node: TreeNode) => {
          const isInspected = currentSearchId === node.id;
          const isPartOfPath = pathIds.includes(node.id);
          const isTargetNode = isInspected && status === 'found';

          let nodeClass = "normal-node";
          if (isTargetNode) nodeClass = "target-node";
          else if (isInspected) nodeClass = "inspect-node";
          else if (isPartOfPath) nodeClass = "path-node";

          return (
            <g key={node.id} className="node-group">
              {/* Glow Effect */}
              {isInspected && (
                <motion.circle
                  cx={node.x} cy={node.y} r={24}
                  className="node-glow"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                />
              )}
              
              {/* Main Circle */}
              <motion.circle
                cx={node.x} cy={node.y} r={18}
                className={`tree-node-circle ${nodeClass}`}
                layout
                transition={{ type: 'spring', stiffness: 150, damping: 15 }}
              />

              {/* Text */}
              <text
                x={node.x} y={node.y + 4}
                className="tree-node-text"
              >
                {node.value}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Cyber Terminal Log */}
      <div className="crypto-terminal-log">
        <span className="terminal-prompt">&gt; BST Radar:</span> {stepDescription}
      </div>
    </div>
  );
};
