const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Turned off for the field pilot: the batch sync skipped the checks the normal endpoints make
// (status, validation, audit log) and dropped visit findings. The PWA now keeps unsent forms on
// the phone and sends them to the normal endpoints. Older cached PWA versions still call this;
// a 4xx keeps their records queued on the phone instead of writing bad rows.
router.post('/', auth, (req, res) => {
  res.status(410).json({
    error: 'Sync luar talian telah dihentikan. Sila kemas kini aplikasi.',
    code: 'SYNC_DISABLED'
  });
});

module.exports = router;
