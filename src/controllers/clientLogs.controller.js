const fs = require('fs');
const path = require('path');
const { z } = require('zod');
const { parse } = require('../utils/schemas');

// Field pilot: the PWA reports failed sends and upload timings so the timeouts and photo size
// can be tuned. Kept in a file, one JSON object per line, so no database change is needed.
const LOG_DIR = path.resolve(process.cwd(), process.env.CLIENT_LOG_DIR || 'logs');
const LOG_FILE = path.join(LOG_DIR, 'client-events.log');

const text = z.string().max(500).optional().nullable();
const entrySchema = z.object({
  at: z.string().max(40),
  kind: z.string().max(40),
  endpoint: text,
  status: z.number().int().optional().nullable(),
  code: text,
  message: text,
  online: z.boolean().optional().nullable(),
  network: text,
  ms: z.number().nonnegative().optional().nullable(),
  bytes: z.number().nonnegative().optional().nullable()
});
const logsSchema = z.object({ entries: z.array(entrySchema).min(1).max(200) });

exports.saveClientLogs = async (req, res, next) => {
  try {
    const { entries } = parse(logsSchema, req.body);
    const receivedAt = new Date().toISOString();
    const lines = entries
      .map((entry) => JSON.stringify({ received_at: receivedAt, user_id: req.user.user_id, ...entry }))
      .join('\n') + '\n';

    await fs.promises.mkdir(LOG_DIR, { recursive: true });
    await fs.promises.appendFile(LOG_FILE, lines, 'utf8');
    res.status(201).json({ saved: entries.length });
  } catch (error) {
    next(error);
  }
};
