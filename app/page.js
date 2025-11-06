"use client";

import { useMemo, useState, useEffect } from 'react';
import ARViewer from '../components/ARViewer';

const PRESETS = [
  {
    name: 'Astronaut',
    glb: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
    usdz: 'https://modelviewer.dev/shared-assets/models/Astronaut.usdz',
    poster: 'https://modelviewer.dev/assets/poster-astronaut.webp'
  },
  {
    name: 'Robot Expressive',
    glb: 'https://modelviewer.dev/shared-assets/models/RobotExpressive.glb',
    usdz: 'https://modelviewer.dev/shared-assets/models/RobotExpressive.usdz',
    poster: 'https://modelviewer.dev/assets/poster-robot.webp'
  },
  {
    name: 'Fox',
    glb: 'https://modelviewer.dev/shared-assets/models/Fox.glb',
    usdz: 'https://modelviewer.dev/shared-assets/models/Fox.usdz',
    poster: 'https://modelviewer.dev/assets/poster-fox.webp'
  }
];

export default function Page() {
  const [glbUrl, setGlbUrl] = useState(PRESETS[0].glb);
  const [usdzUrl, setUsdzUrl] = useState(PRESETS[0].usdz);
  const [posterUrl, setPosterUrl] = useState(PRESETS[0].poster);
  const [arScale, setArScale] = useState('auto');
  const [exposure, setExposure] = useState(1);
  const [cameraOrbit, setCameraOrbit] = useState('45deg 55deg 2.5m');

  const selectedPreset = useMemo(() => PRESETS.find(p => p.glb === glbUrl) || null, [glbUrl]);

  useEffect(() => {
    if (selectedPreset) {
      setUsdzUrl(selectedPreset.usdz);
      setPosterUrl(selectedPreset.poster);
    }
  }, [selectedPreset]);

  return (
    <main className="container">
      <h1 className="title">AR Viewer</h1>
      <p className="subtitle">Visualize GLB and USDZ models with AR support (WebXR, Scene Viewer, Quick Look).</p>

      <section className="panel">
        <div className="field">
          <label>Preset</label>
          <select
            value={glbUrl}
            onChange={(e) => setGlbUrl(e.target.value)}
          >
            {PRESETS.map(p => (
              <option key={p.name} value={p.glb}>{p.name}</option>
            ))}
            <option value="">Custom</option>
          </select>
        </div>

        <div className="grid-2">
          <div className="field">
            <label>GLB URL</label>
            <input
              type="url"
              placeholder="https://example.com/model.glb"
              value={glbUrl}
              onChange={(e) => setGlbUrl(e.target.value)}
            />
          </div>
          <div className="field">
            <label>USDZ URL (iOS)</label>
            <input
              type="url"
              placeholder="https://example.com/model.usdz"
              value={usdzUrl}
              onChange={(e) => setUsdzUrl(e.target.value)}
            />
          </div>
        </div>

        <div className="grid-3">
          <div className="field">
            <label>AR Scale</label>
            <select value={arScale} onChange={(e) => setArScale(e.target.value)}>
              <option value="auto">Auto</option>
              <option value="fixed">Fixed</option>
            </select>
          </div>
          <div className="field">
            <label>Exposure</label>
            <input
              type="range"
              min={0}
              max={2}
              step={0.05}
              value={exposure}
              onChange={(e) => setExposure(parseFloat(e.target.value))}
            />
          </div>
          <div className="field">
            <label>Camera Orbit</label>
            <input
              type="text"
              value={cameraOrbit}
              onChange={(e) => setCameraOrbit(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="viewer">
        <ARViewer
          glbUrl={glbUrl || undefined}
          usdzUrl={usdzUrl || undefined}
          posterUrl={posterUrl}
          arScale={arScale}
          exposure={exposure}
          cameraOrbit={cameraOrbit}
        />
      </section>

      <footer className="footer">
        <span>Works best on AR-capable devices. iOS uses USDZ Quick Look.</span>
      </footer>
    </main>
  );
}
