import { useEffect } from 'react';
import type { SortFrame } from '../../algorithms/sorting/bubbleSort';
import { ArrayVisualizer } from './ArrayVisualizer';
import { usePlaybackEngine } from '../../hooks/usePlaybackEngine';

interface Props {
  frame: {
    bubbleFrames: SortFrame[];
    quickFrames: SortFrame[];
  };
  isPlaying: boolean;
  speed: number;
}

export const SortingRaceVisualizer = ({ frame, isPlaying, speed }: Props) => {
  const { currentFrame: bubbleFrame, play: playBubble, pause: pauseBubble, setSpeed: setSpeedBubble, isFinished: isBubbleFinished } = usePlaybackEngine<SortFrame>(frame.bubbleFrames, speed);
  const { currentFrame: quickFrame, play: playQuick, pause: pauseQuick, setSpeed: setSpeedQuick, isFinished: isQuickFinished } = usePlaybackEngine<SortFrame>(frame.quickFrames, speed);

  useEffect(() => {
    setSpeedBubble(speed);
    setSpeedQuick(speed);
  }, [speed, setSpeedBubble, setSpeedQuick]);

  useEffect(() => {
    if (isPlaying) {
      if (!isBubbleFinished) playBubble();
      if (!isQuickFinished) playQuick();
    } else {
      pauseBubble();
      pauseQuick();
    }
  }, [isPlaying, playBubble, playQuick, pauseBubble, pauseQuick, isBubbleFinished, isQuickFinished]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
      <div style={{ background: 'rgba(15, 23, 42, 0.5)', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
        <h3 style={{ margin: '0 0 10px 0', fontSize: '1rem', color: '#f8fafc', display: 'flex', justifyContent: 'space-between' }}>
          <span>Bubble Sort 🔴</span>
          <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>{isBubbleFinished ? 'Finished' : 'Running...'}</span>
        </h3>
        {bubbleFrame ? <ArrayVisualizer frame={bubbleFrame} /> : <div style={{ height: '200px' }} />}
      </div>
      
      <div style={{ background: 'rgba(15, 23, 42, 0.5)', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
        <h3 style={{ margin: '0 0 10px 0', fontSize: '1rem', color: '#f8fafc', display: 'flex', justifyContent: 'space-between' }}>
          <span>QuickSort ⚡</span>
          <span style={{ color: '#10b981', fontSize: '0.8rem' }}>{isQuickFinished ? 'Finished' : 'Running...'}</span>
        </h3>
        {quickFrame ? <ArrayVisualizer frame={quickFrame} /> : <div style={{ height: '200px' }} />}
      </div>
    </div>
  );
};
