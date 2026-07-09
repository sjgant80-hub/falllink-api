// falllink-api · Express HTTP wrapper around falllink-sdk · MIT · AI-Native Solutions
import express from 'express';

const app = express();
app.use(express.json({ limit: '10mb' }));

app.get('/health', (_req, res) => res.json({ ok: true, tool: 'falllink', version: '1.0.0' }));

app.post('/log', async (req, res) => {
  try {
    const { log } = await import('@ai-native-solutions/falllink-sdk');
    const out = typeof log === 'function' ? await log(req.body) : { error: 'log not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/escapeHtml', async (req, res) => {
  try {
    const { escapeHtml } = await import('@ai-native-solutions/falllink-sdk');
    const out = typeof escapeHtml === 'function' ? await escapeHtml(req.body) : { error: 'escapeHtml not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/shortId', async (req, res) => {
  try {
    const { shortId } = await import('@ai-native-solutions/falllink-sdk');
    const out = typeof shortId === 'function' ? await shortId(req.body) : { error: 'shortId not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/renderAll', async (req, res) => {
  try {
    const { renderAll } = await import('@ai-native-solutions/falllink-sdk');
    const out = typeof renderAll === 'function' ? await renderAll(req.body) : { error: 'renderAll not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('falllink-api listening on :' + PORT));
