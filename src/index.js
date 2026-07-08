// FallLink API · HTTP wrapper around FallLink signaling primitives.
// MIT · AI-Native Solutions.

import express from 'express';
import { encodeBundle, decodeBundle, DEFAULTS } from '@ai-native-solutions/falllink-sdk';

function randId(prefix = 'peer') {
  return prefix + '-' + Math.random().toString(36).slice(2, 10);
}

export function createApp() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/', (_req, res) => {
    res.json({
      name: 'falllink-api',
      version: '1.0.0',
      description: 'HTTP wrapper for FallLink WebRTC signaling primitives',
      endpoints: [
        'GET  /health',
        'GET  /defaults',
        'POST /mint-peer-id     { prefix? }        -> { peerId }',
        'POST /encode-bundle    { payload }        -> { bundle }',
        'POST /decode-bundle    { bundle }         -> { payload }',
        'POST /inspect-bundle   { bundle }         -> { kind, from, peerId, sdpType, byteSize }'
      ]
    });
  });

  app.get('/health', (_req, res) => res.json({ ok: true, ts: Date.now() }));

  app.get('/defaults', (_req, res) => {
    res.json({ stunServers: DEFAULTS.STUN, signalChannel: DEFAULTS.SIGNAL_CHANNEL });
  });

  app.post('/mint-peer-id', (req, res) => {
    const prefix = (req.body && req.body.prefix) || 'peer';
    res.json({ peerId: randId(prefix) });
  });

  app.post('/encode-bundle', (req, res) => {
    try {
      const payload = req.body && req.body.payload;
      if (!payload || typeof payload !== 'object') return res.status(400).json({ error: 'payload required' });
      const bundle = encodeBundle(payload);
      res.json({ bundle });
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  });

  app.post('/decode-bundle', (req, res) => {
    try {
      const bundle = req.body && req.body.bundle;
      if (!bundle) return res.status(400).json({ error: 'bundle required' });
      const payload = decodeBundle(bundle);
      res.json({ payload });
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  });

  app.post('/inspect-bundle', (req, res) => {
    try {
      const bundle = req.body && req.body.bundle;
      if (!bundle) return res.status(400).json({ error: 'bundle required' });
      const payload = decodeBundle(bundle);
      res.json({
        kind: payload.__fl,
        from: payload.from,
        peerId: payload.peerId,
        sdpType: payload.sdp && payload.sdp.type,
        byteSize: bundle.length
      });
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  });

  return app;
}

// CLI entry
if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('index.js')) {
  const port = Number(process.env.PORT) || 8787;
  const app = createApp();
  app.listen(port, () => {
    console.log(`falllink-api listening on :${port}`);
  });
}

export default createApp;
