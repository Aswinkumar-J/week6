const { createItem, getAllItems } = require('../controllers/itemController');
const express = require('express');

const router = express.Router();

router.post('/', createItem);
router.get('/', getAllItems);

module.exports = router;

