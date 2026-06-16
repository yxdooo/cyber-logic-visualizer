import React from 'react';
import { motion } from 'framer-motion';
import type { HuffmanFrame, HuffmanNode } from '../../algorithms/compression/huffman';
import '../../styles/HuffmanVisualizer.css';

interface Props {
  frame: HuffmanFrame;
}

export const HuffmanVisualizer = ({ frame }: Props) => {
  const { stage, nodes, activeNodes, codeTable, originalSizeBits, compressedSizeBits, stepDescription } = frame;

  // Sıkıştırma verimlilik oranı
  const compressionRatio = originalSizeBits > 0 
    ? ((1 - compressedSizeBits / originalSizeBits) * 100).toFixed(1) 
    : '0.0';

  return (
    <div className="huffman-visualizer-container">
      <div className="huffman-dashboard-layout">
        
        {/* MERKEZ: ADIM ADIM YUKARI BÜYÜYEN HUFFMAN AĞACI */}
        <div className="huffman-canvas-area">
          <svg className="huffman-svg" viewBox="0 0 600 320">
            {/* Bağlantı Çizgileri ve Bit Değerleri */}
            {Object.values(nodes).map((node: HuffmanNode) => {
              return (
                <React.Fragment key={`lines-${node.id}`}>
                  {node.leftId && nodes[node.leftId] && (
                    <g>
                      <line
                        x1={node.x} y1={node.y}
                        x2={nodes[node.leftId].x} y2={nodes[node.leftId].y}
                        className={`huffman-edge ${activeNodes.includes(node.leftId) ? 'active' : ''}`}
                      />
                      <text x={(node.x + nodes[node.leftId].x) / 2 - 8} y={(node.y + nodes[node.leftId].y) / 2} className="bit-label">0</text>
                    </g>
                  )}
                  {node.rightId && nodes[node.rightId] && (
                    <g>
                      <line
                        x1={node.x} y1={node.y}
                        x2={nodes[node.rightId].x} y2={nodes[node.rightId].y}
                        className={`huffman-edge ${activeNodes.includes(node.rightId) ? 'active' : ''}`}
                      />
                      <text x={(node.x + nodes[node.rightId].x) / 2 + 8} y={(node.y + nodes[node.rightId].y) / 2} className="bit-label">1</text>
                    </g>
                  )}
                </React.Fragment>
              );
            })}

            {/* Ağaç Düğümleri */}
            {Object.values(nodes).map((node: HuffmanNode) => {
              const isActive = activeNodes.includes(node.id);
              const isLeaf = !node.leftId && !node.rightId;

              return (
                <g key={node.id}>
                  <motion.circle
                    cx={node.x} cy={node.y} r={isLeaf ? 15 : 13}
                    className={`huffman-circle ${isLeaf ? 'leaf' : 'internal'} ${isActive ? 'active-merge' : ''}`}
                    layout
                  />
                  <text x={node.x} y={node.y + 4} className="huffman-node-text">
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* SAĞ: EN KODLU VERİ TABLOSU */}
        <div className="huffman-code-panel">
          <span className="panel-subtitle">BIT TRANSLATION</span>
          <div className="code-list">
            {Object.keys(codeTable).length === 0 ? (
              <span className="empty-text">Awaiting complete state...</span>
            ) : (
              Object.entries(codeTable).map(([char, code]) => (
                <div key={char} className="code-item">
                  <span className="code-char">{char}</span>
                  <span className="code-binary">{code}</span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* SIKIŞTIRMA İSTATİSTİK BANNERI */}
      {stage === 'complete' && (
        <motion.div className="compression-stats-banner" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="stat-box"><span>ORIGINAL SIZE:</span> <strong>{originalSizeBits} BITS</strong></div>
          <div className="stat-box"><span>COMPRESSED SIZE:</span> <strong>{compressedSizeBits} BITS</strong></div>
          <div className="stat-box efficiency"><span>SPACE SAVED:</span> <strong>{compressionRatio}%</strong></div>
        </motion.div>
      )}

      {/* Siber Terminal Günlüğü */}
      <div className="crypto-terminal-log">
        <span className="terminal-prompt">&gt; Huffman Node-Forge:</span> {stepDescription}
      </div>
    </div>
  );
};
