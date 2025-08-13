const express = require('express');
const router = express.Router();
const shopController = require('../controllers/shopController.js');

router.post('/', shopController.createShop);
router.get('/', shopController.getAllShops);
router.get('/:id', shopController.getShopById);
router.put('/:id', shopController.updateShop);
router.delete('/:id', shopController.deleteShop);
router.put('/:id/assign-agent/:agentId', shopController.assignAgentToShop);

module.exports = router;