"use client";

import { useEffect, useId } from 'react';

export default function ARViewer({ glbUrl, usdzUrl, posterUrl, arScale = 'auto', exposure = 1, cameraOrbit = '45deg 55deg 2.5m' }) {
  const id = useId();

  useEffect(() => {
    // Dynamically load the model-viewer web component on the client only
    import('@google/model-viewer');
  }, []);

  return (
    <div className="viewer-wrap">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <model-viewer
        id={`mv-${id}`}
        style={{ width: '100%', height: '70vh', background: 'transparent' }}
        src={glbUrl}
        ios-src={usdzUrl}
        alt="3D model preview"
        ar
        ar-modes="webxr scene-viewer quick-look"
        ar-scale={arScale}
        camera-controls
        autoplay
        shadow-intensity="1"
        exposure={exposure}
        camera-orbit={cameraOrbit}
        poster={posterUrl}
        tone-mapping="aces"
        environment-image="neutral"
      >
      </model-viewer>

      <div className="help">
        <button className="ar-btn" onClick={() => {
          const el = document.getElementById(`mv-${id}`);
          if (el && el.activateAR) el.activateAR();
        }}>Enter AR</button>
      </div>
    </div>
  );
}
