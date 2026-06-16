import '../styles/ControlPanel.css';

interface ControlPanelProps {
  activeMode: 'sorting' | 'sorting-race' | 'encryption' | 'astar' | 'bst' | 'sha256' | 'bfs' | 'dfs' | 'rsa' | 'knapsack' | 'dh' | 'perceptron' | 'huffman' | 'lsystem';
  setActiveMode: (mode: 'sorting' | 'sorting-race' | 'encryption' | 'astar' | 'bst' | 'sha256' | 'bfs' | 'dfs' | 'rsa' | 'knapsack' | 'dh' | 'perceptron' | 'huffman' | 'lsystem') => void;
  isPlaying: boolean;
  speed: number;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
  isGraphSandbox?: boolean;
  setIsGraphSandbox?: (val: boolean) => void;
  
  // Sorting, Grid, Tree props
  onGenerateNewData: () => void;
  dataSize: number;
  onDataSizeChange: (size: number) => void;

  // Encryption props (XOR & SHA-256)
  cryptoInput: string;
  onCryptoInputChange: (val: string) => void;
  cryptoKey: string;
  onCryptoKeyChange: (val: string) => void;

  // BST Props
  bstTarget: number;
  onBstTargetChange: (val: number) => void;

  // RSA Props
  rsaP: number;
  onRsaPChange: (val: number) => void;
  rsaQ: number;
  onRsaQChange: (val: number) => void;
  rsaMessage: number;
  onRsaMessageChange: (val: number) => void;

  // DH Props
  dhAlicePriv: number;
  onDhAlicePrivChange: (val: number) => void;
  dhBobPriv: number;
  onDhBobPrivChange: (val: number) => void;

  // Huffman Props
  huffmanInput: string;
  onHuffmanInputChange: (val: string) => void;
}

export const ControlPanel = ({
  activeMode,
  setActiveMode,
  isPlaying,
  speed,
  onPlayPause,
  onNext,
  onPrev,
  onReset,
  onGenerateNewData,
  dataSize,
  onDataSizeChange,
  cryptoInput,
  onCryptoInputChange,
  cryptoKey,
  onCryptoKeyChange,
  bstTarget,
  onBstTargetChange,
  rsaP,
  onRsaPChange,
  rsaQ,
  onRsaQChange,
  rsaMessage,
  onRsaMessageChange,
  dhAlicePriv,
  onDhAlicePrivChange,
  dhBobPriv,
  onDhBobPrivChange,
  huffmanInput,
  onHuffmanInputChange,
  onSpeedChange,
  isGraphSandbox,
  setIsGraphSandbox
}: ControlPanelProps) => {
  return (
    <div className="control-panel-card">
      <h2 className="panel-title">Control Panel</h2>
      
      {/* Mode Selector Tabs */}
      <div className="mode-selector-tabs" style={{ display: 'flex', gap: '4px', marginBottom: '8px', flexWrap: 'wrap' }}>
        <button 
          className={`btn-secondary ${activeMode === 'sorting' ? 'active' : ''}`}
          onClick={() => setActiveMode('sorting')}
          style={{ flex: '1 1 45%', borderColor: activeMode === 'sorting' ? '#60a5fa' : 'transparent', fontSize: '0.8rem', padding: '6px' }}
        >
          Bubble Sort
        </button>
        <button 
          className={`btn-secondary ${activeMode === 'sorting-race' ? 'active' : ''}`}
          onClick={() => setActiveMode('sorting-race')}
          style={{ flex: '1 1 45%', borderColor: activeMode === 'sorting-race' ? '#60a5fa' : 'transparent', fontSize: '0.8rem', padding: '6px' }}
        >
          Sorting Race
        </button>
        <button 
          className={`btn-secondary ${activeMode === 'encryption' ? 'active' : ''}`}
          onClick={() => setActiveMode('encryption')}
          style={{ flex: '1 1 45%', borderColor: activeMode === 'encryption' ? '#60a5fa' : 'transparent', fontSize: '0.8rem', padding: '6px' }}
        >
          XOR Cipher
        </button>
        <button 
          className={`btn-secondary ${activeMode === 'astar' ? 'active' : ''}`}
          onClick={() => setActiveMode('astar')}
          style={{ flex: '1 1 30%', borderColor: activeMode === 'astar' ? '#60a5fa' : 'transparent', fontSize: '0.8rem', padding: '6px' }}
        >
          A* Pathfinding
        </button>
        <button 
          className={`btn-secondary ${activeMode === 'bst' ? 'active' : ''}`}
          onClick={() => setActiveMode('bst')}
          style={{ flex: '1 1 30%', borderColor: activeMode === 'bst' ? '#60a5fa' : 'transparent', fontSize: '0.8rem', padding: '6px' }}
        >
          BST Search
        </button>
        <button 
          className={`btn-secondary ${activeMode === 'sha256' ? 'active' : ''}`}
          onClick={() => setActiveMode('sha256')}
          style={{ flex: '1 1 30%', borderColor: activeMode === 'sha256' ? '#60a5fa' : 'transparent', fontSize: '0.8rem', padding: '6px' }}
        >
          SHA-256
        </button>
        <button 
          className={`btn-secondary ${activeMode === 'rsa' ? 'active' : ''}`}
          onClick={() => setActiveMode('rsa')}
          style={{ flex: '1 1 30%', borderColor: activeMode === 'rsa' ? '#60a5fa' : 'transparent', fontSize: '0.8rem', padding: '6px' }}
        >
          RSA Cipher
        </button>
        <button 
          className={`btn-secondary ${activeMode === 'dh' ? 'active' : ''}`}
          onClick={() => setActiveMode('dh')}
          style={{ flex: '1 1 30%', borderColor: activeMode === 'dh' ? '#60a5fa' : 'transparent', fontSize: '0.8rem', padding: '6px' }}
        >
          DH Exchange
        </button>
        <button 
          className={`btn-secondary ${activeMode === 'bfs' ? 'active' : ''}`}
          onClick={() => setActiveMode('bfs')}
          style={{ flex: '1 1 45%', borderColor: activeMode === 'bfs' ? '#60a5fa' : 'transparent', fontSize: '0.8rem', padding: '6px' }}
        >
          BFS Graph
        </button>
        <button 
          className={`btn-secondary ${activeMode === 'dfs' ? 'active' : ''}`}
          onClick={() => setActiveMode('dfs')}
          style={{ flex: '1 1 45%', borderColor: activeMode === 'dfs' ? '#60a5fa' : 'transparent', fontSize: '0.8rem', padding: '6px' }}
        >
          DFS Graph
        </button>
        <button 
          className={`btn-secondary ${activeMode === 'knapsack' ? 'active' : ''}`}
          onClick={() => setActiveMode('knapsack')}
          style={{ flex: '1 1 45%', borderColor: activeMode === 'knapsack' ? '#60a5fa' : 'transparent', fontSize: '0.8rem', padding: '6px' }}
        >
          Knapsack DP
        </button>

        {/* AI, Compression, & Recursion */}
        <h3 className="panel-section-title">AI, Compression & Math</h3>
        <div className="button-group">
          <button 
            className={`btn-secondary ${activeMode === 'perceptron' ? 'active' : ''}`}
            onClick={() => setActiveMode('perceptron')}
            style={{ flex: '1 1 45%', borderColor: activeMode === 'perceptron' ? '#60a5fa' : 'transparent', fontSize: '0.8rem', padding: '6px' }}
          >
            Perceptron (AI)
          </button>
          <button 
            className={`btn-secondary ${activeMode === 'huffman' ? 'active' : ''}`}
            onClick={() => setActiveMode('huffman')}
            style={{ flex: '1 1 45%', borderColor: activeMode === 'huffman' ? '#60a5fa' : 'transparent', fontSize: '0.8rem', padding: '6px' }}
          >
            Huffman Coding
          </button>
          <button 
            className={`btn-secondary ${activeMode === 'lsystem' ? 'active' : ''}`}
            onClick={() => setActiveMode('lsystem')}
            style={{ flex: '1 1 100%', borderColor: activeMode === 'lsystem' ? '#60a5fa' : 'transparent', fontSize: '0.8rem', padding: '6px' }}
          >
            L-System Fractal Tree
          </button>
        </div>
      </div>

      <hr className="panel-divider" />

      {/* Dataset Settings */}
      <div className="panel-section">
        <label className="section-label">Data Input</label>
        
        {activeMode === 'encryption' || activeMode === 'sha256' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>Plaintext:</label>
              <input 
                type="text" 
                value={cryptoInput} 
                onChange={(e) => onCryptoInputChange(e.target.value)}
                style={{ padding: '8px', borderRadius: '6px', border: '1px solid #475569', background: 'rgba(15, 23, 42, 0.5)', color: 'white' }}
              />
            </div>
            {activeMode === 'encryption' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>Key (XOR Only):</label>
                <input 
                  type="text" 
                  value={cryptoKey} 
                  onChange={(e) => onCryptoKeyChange(e.target.value)}
                  style={{ padding: '8px', borderRadius: '6px', border: '1px solid #475569', background: 'rgba(15, 23, 42, 0.5)', color: 'white' }}
                />
              </div>
            )}
          </div>
        ) : activeMode === 'bst' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>Target Number:</label>
              <input 
                type="number" 
                value={bstTarget} 
                onChange={(e) => onBstTargetChange(Number(e.target.value))}
                style={{ padding: '8px', borderRadius: '6px', border: '1px solid #475569', background: 'rgba(15, 23, 42, 0.5)', color: 'white' }}
              />
            </div>
            <button onClick={onGenerateNewData} className="btn-secondary" style={{ marginTop: '4px' }}>
              Generate Random BST
            </button>
          </div>
        ) : activeMode === 'bfs' || activeMode === 'dfs' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>Graph structure is fixed for optimal topology visualization. Click play to start traversal!</span>
          </div>
        ) : activeMode === 'rsa' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>Safe Prime Pairs (p, q):</label>
              <select 
                value={`${rsaP},${rsaQ}`} 
                onChange={(e) => {
                  const [p, q] = e.target.value.split(',').map(Number);
                  onRsaPChange(p);
                  onRsaQChange(q);
                }}
                style={{ padding: '8px', borderRadius: '6px', border: '1px solid #475569', background: 'rgba(15, 23, 42, 0.5)', color: 'white' }}
              >
                <option value="11,13">11 and 13</option>
                <option value="17,19">17 and 19</option>
                <option value="61,53">61 and 53</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>Message (Number):</label>
              <input 
                type="number" 
                value={rsaMessage} 
                onChange={(e) => onRsaMessageChange(Number(e.target.value))}
                style={{ padding: '8px', borderRadius: '6px', border: '1px solid #475569', background: 'rgba(15, 23, 42, 0.5)', color: 'white' }}
              />
            </div>
          </div>
        ) : activeMode === 'knapsack' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>Knapsack items are randomly generated. Click 'Generate New Knapsack' to randomize items.</span>
            <button onClick={onGenerateNewData} className="btn-secondary" style={{ marginTop: '4px' }}>
              Generate New Knapsack
            </button>
          </div>
        ) : activeMode === 'dh' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>Alice Private Key (a):</label>
              <input 
                type="number" 
                value={dhAlicePriv} 
                onChange={(e) => onDhAlicePrivChange(Number(e.target.value))}
                style={{ padding: '8px', borderRadius: '6px', border: '1px solid #475569', background: 'rgba(15, 23, 42, 0.5)', color: 'white' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>Bob Private Key (b):</label>
              <input 
                type="number" 
                value={dhBobPriv} 
                onChange={(e) => onDhBobPrivChange(Number(e.target.value))}
                style={{ padding: '8px', borderRadius: '6px', border: '1px solid #475569', background: 'rgba(15, 23, 42, 0.5)', color: 'white' }}
              />
            </div>
          </div>
        ) : activeMode === 'perceptron' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>Linearly separable dataset (Red/Blue). Click to regenerate points.</span>
            <button onClick={onGenerateNewData} className="btn-secondary" style={{ marginTop: '4px' }}>
              Generate Neural Dataset
            </button>
          </div>
        ) : activeMode === 'huffman' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>Text to Compress:</label>
              <input 
                type="text" 
                value={huffmanInput} 
                onChange={(e) => onHuffmanInputChange(e.target.value)}
                style={{ padding: '8px', borderRadius: '6px', border: '1px solid #475569', background: 'rgba(15, 23, 42, 0.5)', color: 'white', textTransform: 'uppercase' }}
                maxLength={15}
              />
            </div>
          </div>
        ) : (
          <>
            <div className="slider-container">
              <span>{activeMode === 'astar' ? 'Grid Size' : 'Array Size'}: {dataSize}</span>
              <input 
                type="range" 
                min="5" 
                max="25" 
                value={dataSize} 
                onChange={(e) => onDataSizeChange(Number(e.target.value))}
                className="premium-slider"
              />
            </div>
            <button onClick={onGenerateNewData} className="btn-secondary">
              Generate New {activeMode === 'astar' ? 'Grid' : 'Array'}
            </button>
          </>
        )}
      </div>

      <hr className="panel-divider" />

      {/* Media Controls */}
      <div className="panel-section">
        <label className="section-label">Animation Controls</label>
        <div className="media-buttons">
          <button onClick={onPrev} className="btn-icon" title="Step Back">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6L18 6v12z"/></svg>
          </button>
          
          <button onClick={onPlayPause} className={`btn-icon btn-main ${isPlaying ? 'active' : ''}`} title={isPlaying ? 'Pause' : 'Play'}>
            {isPlaying ? (
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            )}
          </button>

          <button onClick={onNext} className="btn-icon" title="Step Forward">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 18l8.5-6L5 6zm11-12h2v12h-2z"/></svg>
          </button>

          <button onClick={onReset} className="btn-icon" title="Reset">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>
          </button>
        </div>
      </div>

      <hr className="panel-divider" />

      {/* Speed Control */}
      <div className="panel-section">
        <div className="slider-container" style={{ display: 'flex', alignItems: 'center' }}>
          <div className="speed-control" style={{ flexGrow: 1 }}>
            <label className="section-label">Speed: {speed}ms</label>
            <input 
              type="range" 
              min="10" 
              max="1000" 
              step="10" 
              value={speed} 
              onChange={(e) => onSpeedChange(Number(e.target.value))}
              className="premium-slider speed-slider"
            />
          </div>
          
          {(activeMode === 'bfs' || activeMode === 'dfs') && setIsGraphSandbox && (
            <button 
              className={`btn-secondary ${isGraphSandbox ? 'active' : ''}`}
              onClick={() => setIsGraphSandbox(!isGraphSandbox)}
              style={{ 
                marginLeft: '15px', 
                borderColor: isGraphSandbox ? '#f59e0b' : 'transparent',
                color: isGraphSandbox ? '#f59e0b' : '#94a3b8'
              }}
            >
              {isGraphSandbox ? '🛠️ Sandbox ON' : 'Sandbox OFF'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
