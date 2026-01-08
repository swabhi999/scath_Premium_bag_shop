const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('procuct Router Working');
});

module.exports = router;