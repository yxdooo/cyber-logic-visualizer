import { useState, useEffect, useCallback, useRef } from 'react';
import { usePlaybackEngine } from './hooks/usePlaybackEngine';
import { generateGraphData } from './algorithms/graphs/graphTraversal';
import type { KnapsackItem } from './algorithms/optimization/knapsack';
import { generateLinearData, type DataPoint } from './algorithms/ai/perceptron';
import { ArrayVisualizer } from './components/visualizers/ArrayVisualizer';
import { StringVisualizer } from './components/visualizers/StringVisualizer';
import { GridVisualizer } from './components/visualizers/GridVisualizer';
import { TreeVisualizer } from './components/visualizers/TreeVisualizer';
import { HashVisualizer } from './components/visualizers/HashVisualizer';
import { GraphVisualizer } from './components/visualizers/GraphVisualizer';
import { RSAVisualizer } from './components/visualizers/RSAVisualizer';
import { KnapsackVisualizer } from './components/visualizers/KnapsackVisualizer';
import { DHVisualizer } from './components/visualizers/DHVisualizer';
import { PerceptronVisualizer } from './components/visualizers/PerceptronVisualizer';
import { HuffmanVisualizer } from './components/visualizers/HuffmanVisualizer';
import { SortingRaceVisualizer } from './components/visualizers/SortingRaceVisualizer';
import { LSystemVisualizer } from './components/visualizers/LSystemVisualizer';
import { ControlPanel } from './components/ControlPanel';
import { complexityMap } from './utils/complexityData';
import './styles/App.css';

export default function App() {
  const [activeMode, setActiveMode] = useState<'sorting' | 'sorting-race' | 'encryption' | 'astar' | 'bst' | 'sha256' | 'bfs' | 'dfs' | 'rsa' | 'knapsack' | 'dh' | 'perceptron' | 'huffman' | 'lsystem'>('lsystem');
  const [framesMode, setFramesMode] = useState('lsystem');
  
  const [dataSize, setDataSize] = useState(5); // Default to depth 5 for L-System
  const [rawArray, setRawArray] = useState<number[]>([]);
  const [gridSize, setGridSize] = useState(12);

  const [cryptoInput, setCryptoInput] = useState("HELLO");
  const [cryptoKey, setCryptoKey] = useState("KEY");

  const [bstTarget, setBstTarget] = useState(50);
  const [bstDataset, setBstDataset] = useState<number[]>([]);

  // RSA Default State
  const [rsaP, setRsaP] = useState(61);
  const [rsaQ, setRsaQ] = useState(53);
  const [rsaMessage, setRsaMessage] = useState(65); // ASCII 'A'

  // Knapsack State
  const [knapsackItems, setKnapsackItems] = useState<KnapsackItem[]>([]);
  const [knapsackCapacity, setKnapsackCapacity] = useState(15);

  // DH State
  const [dhAlicePriv, setDhAlicePriv] = useState(15);
  const [dhBobPriv, setDhBobPriv] = useState(25);

  // Perceptron State
  const [perceptronPoints, setPerceptronPoints] = useState<DataPoint[]>([]);

  // Huffman State
  const [huffmanInput, setHuffmanInput] = useState("BABBAGE");

  const [speed, setSpeed] = useState(200);

  // Generate random data based on mode
  const generateNewData = useCallback(() => {
    if (activeMode === 'sorting' || activeMode === 'sorting-race') {
      const arr = Array.from({ length: dataSize }, () => Math.floor(Math.random() * 100) + 1);
      setRawArray(arr);
    } else if (activeMode === 'perceptron') {
      setPerceptronPoints(generateLinearData(24));
    } else if (activeMode === 'astar') {
      setGridSize(dataSize);
    } else if (activeMode === 'bst') {
      // Generate unique random numbers for BST
      const uniqueNums = new Set<number>();
      while(uniqueNums.size < 15) {
        uniqueNums.add(Math.floor(Math.random() * 100) + 1);
      }
      const arr = Array.from(uniqueNums);
      setBstDataset(arr);
      // Pick a random target from the array, or a completely random one (50% chance)
      if (Math.random() > 0.5) {
        setBstTarget(arr[Math.floor(Math.random() * arr.length)]);
      } else {
        setBstTarget(Math.floor(Math.random() * 100) + 1);
      }
    } else if (activeMode === 'knapsack') {
      const itemsCount = Math.floor(Math.random() * 3) + 4; // 4 to 6 items
      const newItems: KnapsackItem[] = [];
      for (let i = 1; i <= itemsCount; i++) {
        newItems.push({
          id: i,
          weight: Math.floor(Math.random() * 5) + 1,
          value: Math.floor(Math.random() * 20) + 5
        });
      }
      setKnapsackItems(newItems);
      setKnapsackCapacity(Math.floor(Math.random() * 8) + 10); // capacity 10 to 17
    }
  }, [activeMode, dataSize]);

  // Initial load
  useEffect(() => {
    generateNewData();
  }, [activeMode, dataSize, gridSize, generateNewData]);

  // Pre-generate static graph data and make it editable
  const [graphData, setGraphData] = useState(() => generateGraphData());
  const [isGraphSandbox, setIsGraphSandbox] = useState(false);

  const [frames, setFrames] = useState<any[]>([]);
  const [isComputing, setIsComputing] = useState(false);
  const workerRef = useRef<Worker | null>(null);

  // Initialize Web Worker
  useEffect(() => {
    workerRef.current = new Worker(new URL('./workers/frameGenerator.worker.ts', import.meta.url), {
      type: 'module'
    });

    workerRef.current.onmessage = (e) => {
      if (e.data.status === 'success') {
        setFrames(e.data.frames);
        setFramesMode(e.data.mode); // Track which mode these frames belong to
      } else {
        console.error("Worker error:", e.data.message);
      }
      setIsComputing(false);
    };

    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  // Compute frames dynamically based on active mode via Web Worker
  useEffect(() => {
    setIsComputing(true);
    setFrames([]); // Clear old frames to prevent visualizers from crashing with mismatched frame types
    const payload = {
      rawArray,
      cryptoInput,
      cryptoKey,
      gridSize,
      bstDataset,
      bstTarget,
      graphData,
      rsaP,
      rsaQ,
      rsaMessage,
      knapsackItems,
      knapsackCapacity,
      dhAlicePriv,
      dhBobPriv,
      perceptronPoints,
      huffmanInput,
      dataSize
    };
    workerRef.current?.postMessage({ mode: activeMode, payload });
  }, [activeMode, dataSize, rawArray, cryptoInput, cryptoKey, gridSize, bstDataset, bstTarget, graphData, rsaP, rsaQ, rsaMessage, knapsackItems, knapsackCapacity, dhAlicePriv, dhBobPriv, perceptronPoints, huffmanInput]);

  // Playback Engine
  const {
    currentFrame,
    isPlaying,
    play,
    pause,
    next,
    prev,
    restart: reset,
    setSpeed: setPlaybackSpeed
  } = usePlaybackEngine<any>(frames, speed);

  const handleSpeedChange = (newSpeed: number) => {
    setSpeed(newSpeed);
    setPlaybackSpeed(newSpeed);
  };

  const getStageTitle = () => {
    if (activeMode === 'sorting') return 'Bubble Sort';
    if (activeMode === 'sorting-race') return 'Sorting Race (Bubble vs QuickSort)';
    if (activeMode === 'encryption') return 'XOR Cipher';
    if (activeMode === 'astar') return 'A* Pathfinding';
    if (activeMode === 'bst') return 'BST Search';
    if (activeMode === 'sha256') return 'SHA-256 Hashing';
    if (activeMode === 'rsa') return 'RSA Asymmetric Encryption';
    if (activeMode === 'knapsack') return 'Knapsack DP (0/1)';
    if (activeMode === 'dh') return 'Diffie-Hellman Key Exchange';
    if (activeMode === 'perceptron') return 'Perceptron AI';
    if (activeMode === 'huffman') return 'Huffman Coding';
    if (activeMode === 'lsystem') return 'L-System Fractal Tree';
    return 'Unknown Mode';
  };

  const getStatusNode = () => {
    if (activeMode === 'sorting-race') {
      return (
        <span className="status-text running">Racing</span>
      );
    } else if (activeMode === 'sorting') {
      return (currentFrame as any)?.isSorted ? (
        <span className="status-text sorted">Completed</span>
      ) : isPlaying ? (
        <span className="status-text running">Running</span>
      ) : (
        <span className="status-text paused">Paused</span>
      );
    } else if (activeMode === 'encryption') {
      return (currentFrame as any)?.currentTextIndex === cryptoInput.length ? (
        <span className="status-text sorted">Encrypted</span>
      ) : isPlaying ? (
        <span className="status-text running">Processing</span>
      ) : (
        <span className="status-text paused">Paused</span>
      );
    } else if (activeMode === 'astar') {
      return (currentFrame as any)?.isPathFound ? (
        <span className="status-text sorted">Path Found</span>
      ) : isPlaying ? (
        <span className="status-text running">Searching</span>
      ) : (
        <span className="status-text paused">Paused</span>
      );
    } else if (activeMode === 'sha256') {
      return (currentFrame as any)?.stage === 'final' ? (
        <span className="status-text sorted">Hashed</span>
      ) : isPlaying ? (
        <span className="status-text running">Processing</span>
      ) : (
        <span className="status-text paused">Paused</span>
      );
    } else if (activeMode === 'bfs' || activeMode === 'dfs') {
      return (currentFrame as any)?.frontierNodeIds?.length === 0 ? (
        <span className="status-text sorted">Mapped</span>
      ) : isPlaying ? (
        <span className="status-text running">Traversing</span>
      ) : (
        <span className="status-text paused">Paused</span>
      );
    } else if (activeMode === 'rsa') {
      return (currentFrame as any)?.stage === 'decrypting' ? (
        <span className="status-text sorted">Complete</span>
      ) : isPlaying ? (
        <span className="status-text running">Processing</span>
      ) : (
        <span className="status-text paused">Paused</span>
      );
    } else if (activeMode === 'knapsack') {
      return (currentFrame as any)?.decision === 'done' ? (
        <span className="status-text sorted">Optimized</span>
      ) : isPlaying ? (
        <span className="status-text running">Computing</span>
      ) : (
        <span className="status-text paused">Paused</span>
      );
    } else if (activeMode === 'dh') {
      return (currentFrame as any)?.stage === 'final_key' ? (
        <span className="status-text sorted">Secured</span>
      ) : isPlaying ? (
        <span className="status-text running">Exchanging</span>
      ) : (
        <span className="status-text paused">Paused</span>
      );
    } else if (activeMode === 'perceptron') {
      return (currentFrame as any)?.isTrained ? (
        <span className="status-text sorted">Trained</span>
      ) : isPlaying ? (
        <span className="status-text running">Learning</span>
      ) : (
        <span className="status-text paused">Paused</span>
      );
    } else if (activeMode === 'huffman') {
      return (currentFrame as any)?.stage === 'complete' ? (
        <span className="status-text sorted">Compressed</span>
      ) : isPlaying ? (
        <span className="status-text running">Building</span>
      ) : (
        <span className="status-text paused">Paused</span>
      );
    } else {
      const status = (currentFrame as any)?.status;
      return status === 'found' ? (
        <span className="status-text sorted">Found</span>
      ) : status === 'not_found' ? (
        <span className="status-text paused">Not Found</span>
      ) : isPlaying ? (
        <span className="status-text running">Searching</span>
      ) : (
        <span className="status-text paused">Paused</span>
      );
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Logic <span className="text-gradient">Visualizer</span></h1>
        <p>Explore the mechanics of algorithms down to the bit level</p>
      </header>

      <main className="dashboard-grid">
        <section className="sidebar-area">
          <ControlPanel 
            activeMode={activeMode} 
            setActiveMode={setActiveMode}
            isPlaying={isPlaying}
            speed={speed}
            onPlayPause={() => isPlaying ? pause() : play()}
            onReset={reset}
            onNext={next}
            onPrev={prev}
            onSpeedChange={handleSpeedChange}
            isGraphSandbox={isGraphSandbox}
            setIsGraphSandbox={setIsGraphSandbox}
            onGenerateNewData={generateNewData}
            dataSize={dataSize}
            onDataSizeChange={setDataSize}
            cryptoInput={cryptoInput}
            onCryptoInputChange={setCryptoInput}
            cryptoKey={cryptoKey}
            onCryptoKeyChange={setCryptoKey}
            bstTarget={bstTarget}
            onBstTargetChange={setBstTarget}
            rsaP={rsaP}
            onRsaPChange={setRsaP}
            rsaQ={rsaQ}
            onRsaQChange={setRsaQ}
            rsaMessage={rsaMessage}
            onRsaMessageChange={setRsaMessage}
            dhAlicePriv={dhAlicePriv}
            onDhAlicePrivChange={setDhAlicePriv}
            dhBobPriv={dhBobPriv}
            onDhBobPrivChange={setDhBobPriv}
            huffmanInput={huffmanInput}
            onHuffmanInputChange={setHuffmanInput}
          />
        </section>

        <section className="stage-area">
          <div className="visualizer-stage-card" style={{ position: 'relative' }}>
            <div className="stage-header">
              <span className="badge">{getStageTitle()}</span>
              <div className="stage-status">{getStatusNode()}</div>
            </div>
            
            {/* Complexity Overlay */}
            {complexityMap[activeMode] && (
              <div className="complexity-overlay" style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(15, 23, 42, 0.8)', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '10px 15px', borderRadius: '8px', zIndex: 10, backdropFilter: 'blur(4px)', maxWidth: '250px' }}>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>Complexity</div>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '6px' }}>
                  <div style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#60a5fa', padding: '2px 6px', borderRadius: '4px', fontSize: '0.8rem', fontFamily: 'monospace' }}>T: {complexityMap[activeMode].time}</div>
                  <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#34d399', padding: '2px 6px', borderRadius: '4px', fontSize: '0.8rem', fontFamily: 'monospace' }}>S: {complexityMap[activeMode].space}</div>
                </div>
                <div style={{ fontSize: '0.7rem', color: '#cbd5e1', lineHeight: '1.4' }}>{complexityMap[activeMode].description}</div>
              </div>
            )}

            <div className="stage-content" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '20px' }}>
              {isComputing ? (
                <div className="computing-overlay" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#60a5fa', gap: '10px' }}>
                  <div className="spinner" style={{ width: '40px', height: '40px', border: '4px solid rgba(96, 165, 250, 0.2)', borderTop: '4px solid #60a5fa', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                  <span style={{ fontFamily: 'monospace', fontWeight: 'bold' }}>COMPUTING...</span>
                  <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                </div>
              ) : framesMode === activeMode ? (
                <>
                  {currentFrame && activeMode === 'sorting' && (
                    <ArrayVisualizer frame={currentFrame} />
                  )}
                  {frames.length > 0 && activeMode === 'sorting-race' && (
                    <SortingRaceVisualizer frame={frames[0]} isPlaying={isPlaying} speed={speed} />
                  )}
                  {currentFrame && activeMode === 'encryption' && (
                    <StringVisualizer frame={currentFrame} />
                  )}
                  {currentFrame && activeMode === 'astar' && (
                    <GridVisualizer frame={currentFrame} />
                  )}
                  {currentFrame && activeMode === 'bst' && (
                    <TreeVisualizer frame={currentFrame} />
                  )}
                  {currentFrame && activeMode === 'sha256' && (
                    <HashVisualizer frame={currentFrame} />
                  )}
                  {currentFrame && (activeMode === 'bfs' || activeMode === 'dfs') && (
                    <GraphVisualizer 
                      frame={currentFrame} 
                      isSandbox={isGraphSandbox}
                      graphData={graphData}
                      setGraphData={setGraphData}
                    />
                  )}
                  {currentFrame && activeMode === 'rsa' && (
                    <RSAVisualizer frame={currentFrame} />
                  )}
                  {currentFrame && activeMode === 'knapsack' && (
                    <KnapsackVisualizer frame={currentFrame} />
                  )}
                  {currentFrame && activeMode === 'dh' && (
                    <DHVisualizer frame={currentFrame} />
                  )}
                  {currentFrame && activeMode === 'perceptron' && (
                    <PerceptronVisualizer frame={currentFrame} />
                  )}
                  {currentFrame && activeMode === 'huffman' && (
                    <HuffmanVisualizer frame={currentFrame} />
                  )}
                  {currentFrame && activeMode === 'lsystem' && (
                    <LSystemVisualizer frame={currentFrame} />
                  )}
                </>
              ) : null}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
