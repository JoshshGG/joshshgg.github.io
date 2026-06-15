import React, { useState, useEffect } from 'react';
import './App.css'
import CountUp from './common/CountUp'
import BlobCursor from './common/BlobCursor';

const getKSTCountdownText = () => {
  const targetTime = new Date('2027-01-01T00:00:00+09:00').getTime();
  const now = Date.now();
  const difference = targetTime - now;

  if (difference <= 0) {
    return '00:00:00:00';
  }

  const totalCentiseconds = Math.floor(difference / 10);
  const centiseconds = totalCentiseconds % 100;

  const totalSeconds = Math.floor(totalCentiseconds / 100);
  const seconds = totalSeconds % 60;

  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;

  const hours = Math.floor(totalMinutes / 60);

  const hStr = String(hours).padStart(2, '0');
  const mStr = String(minutes).padStart(2, '0');
  const sStr = String(seconds).padStart(2, '0');
  const cStr = String(centiseconds).padStart(2, '0');

  return `${hStr}:${mStr}:${sStr}:${cStr}`;
};

function App() {
  const [countdownText, setCountdownText] = useState(getKSTCountdownText());

  useEffect(() => {
    let animationFrameId;

    const updateCountdown = () => {
      setCountdownText(getKSTCountdownText());
      animationFrameId = requestAnimationFrame(updateCountdown);
    };

    animationFrameId = requestAnimationFrame(updateCountdown);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <>
      <BlobCursor
        blobType="circle"
        fillColor="#8c00ff"
        trailCount={5}
        sizes={[80, 80, 80]}
        innerSizes={[20, 20, 20]}
        innerColor="rgba(255,255,255,0.8)"
        opacities={[0.6, 0.6, 0.6]}
        shadowColor="#ff0000"
        shadowBlur={20}
        shadowOffsetX={10}
        shadowOffsetY={10}
        filterStdDeviation={30}
        useFilter={true}
        fastDuration={0.97}
        slowDuration={0.27}
        zIndex={1}
      />
      <div className="app-container">
        <h1 className="gradient-text">Wait Until...
          <CountUp
            from={0}
            to={2027}
            separator=""
            direction="up"
            duration={0.5}
            className="count-up-text"
          />
        </h1>
        <hr className="separator" />
        <h2 className="gradient-text" style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', zIndex: 2 }}>
          {countdownText}
        </h2>
      </div>
    </>
  )
}

export default App

