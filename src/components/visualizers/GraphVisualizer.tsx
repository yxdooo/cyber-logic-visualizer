import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { GraphFrame, GraphNode, GraphEdge } from '../../algorithms/graphs/graphTraversal';
import '../../styles/GraphVisualizer.css';

interface Props {
  frame: GraphFrame | null;
  isSandbox?: boolean;
  graphData?: { nodes: GraphNode[]; edges: GraphEdge[] };
  setGraphData?: React.Dispatch<React.SetStateAction<{ nodes: GraphNode[]; edges: GraphEdge[] }>>;
}

export const GraphVisualizer = ({ frame, isSandbox, graphData, setGraphData }: Props) => {
  const [draggingNode, setDraggingNode] = useState<string | null>(null);

  // If in sandbox mode, use graphData directly
  const displayNodes = isSandbox && graphData ? graphData.nodes : (frame?.nodes || []);
  const displayEdges = isSandbox && graphData ? graphData.edges : (frame?.edges || []);
  
  if (!isSandbox && !frame) return <div className="graph-visualizer-container">Initializing...</div>;

  const handlePointerDown = (e: React.PointerEvent, nodeId: string) => {
    if (!isSandbox) return;
    e.stopPropagation();
    setDraggingNode(nodeId);
    (e.target as Element).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isSandbox || !draggingNode || !graphData || !setGraphData) return;
    const svg = e.currentTarget as SVGSVGElement;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());
    if (!svgP) return;

    setGraphData(prev => ({
      ...prev,
      nodes: prev.nodes.map(n => n.id === draggingNode ? { ...n, x: svgP.x, y: svgP.y } : n)
    }));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (draggingNode) {
      setDraggingNode(null);
      (e.target as Element).releasePointerCapture(e.pointerId);
    }
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    if (!isSandbox || !graphData || !setGraphData) return;
    const svg = e.currentTarget as SVGSVGElement;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());
    if (!svgP) return;

    const newNode: GraphNode = {
      id: `node-${Date.now()}`,
      label: String.fromCharCode(65 + graphData.nodes.length % 26),
      x: svgP.x,
      y: svgP.y
    };
    setGraphData(prev => ({ ...prev, nodes: [...prev.nodes, newNode] }));
  };

  return (
    <div className="graph-visualizer-container">
      {isSandbox && <div style={{position: 'absolute', top: 10, left: 10, color: '#f59e0b', fontSize: '12px', background: 'rgba(0,0,0,0.5)', padding: '4px 8px', borderRadius: '4px'}}>Sandbox Mode: Drag nodes. Double click to add node.</div>}
      <svg 
        className="graph-svg" 
        viewBox="0 0 600 350"
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onDoubleClick={handleDoubleClick}
        style={{ cursor: isSandbox ? 'crosshair' : 'default' }}
      >
        {/* Edges */}
        {displayEdges.map((edge, idx) => {
          const fromNode = displayNodes.find(n => n.id === edge.from);
          const toNode = displayNodes.find(n => n.id === edge.to);
          
          if (!fromNode || !toNode) return null;

          // Highlight edge if both nodes are visited
          const isTraversed = !isSandbox && frame ? frame.visitedNodeIds.includes(edge.from) && frame.visitedNodeIds.includes(edge.to) : false;

          return (
            <line
              key={`edge-${idx}`}
              x1={fromNode.x} y1={fromNode.y}
              x2={toNode.x} y2={toNode.y}
              className={`graph-edge ${isTraversed ? 'traversed' : ''}`}
            />
          );
        })}

        {/* Nodes */}
        {displayNodes.map((node) => {
          const isCurrent = !isSandbox && frame ? frame.currentNodeId === node.id : false;
          const isVisited = !isSandbox && frame ? frame.visitedNodeIds.includes(node.id) : false;
          const isFrontier = !isSandbox && frame ? frame.frontierNodeIds.includes(node.id) : false;

          let nodeClass = "normal";
          if (isCurrent) nodeClass = "current";
          else if (isVisited) nodeClass = "visited";
          else if (isFrontier) nodeClass = "frontier";

          return (
            <g key={node.id} className="graph-node-group">
              {isCurrent && (
                <motion.circle
                  cx={node.x} cy={node.y} r={22}
                  className="graph-glow"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.7, 0.3] }}
                  transition={{ repeat: Infinity, duration: 1.2 }}
                />
              )}
              <circle
                cx={node.x} cy={node.y} r={16}
                className={`graph-node ${nodeClass}`}
                onPointerDown={(e) => handlePointerDown(e, node.id)}
                style={{ cursor: isSandbox ? 'grab' : 'default' }}
              />
              <text x={node.x} y={node.y + 4} className="graph-node-text">
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Memory Structure Visualizer (Queue / Stack Monitor) */}
      {!isSandbox && frame && (
        <div className="data-structure-monitor">
          <span className="monitor-title">
            {frame.structureType === 'queue' ? 'FIFO QUEUE (BFS)' : 'LIFO STACK (DFS)'}
          </span>
          <div className="monitor-elements">
            {frame.structureElements.length === 0 ? (
              <span className="empty-text">EMPTY</span>
            ) : (
              frame.structureElements.map((el, idx) => (
                <span key={idx} className="monitor-item">{el}</span>
              ))
            )}
          </div>
        </div>
      )}

      {/* Cyber Terminal Log */}
      {!isSandbox && frame && (
        <div className="crypto-terminal-log">
          <span className="terminal-prompt">&gt; Net Radar:</span> {frame.stepDescription}
        </div>
      )}
    </div>
  );
};
