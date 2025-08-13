const express = require('express');
const router = express.Router();
const licenseController = require('../controllers/licenseController.js');

router.post('/', licenseController.createLicense);
router.get('/', licenseController.getAllLicenses);
router.get('/:id', licenseController.getLicenseById);
router.put('/:id', licenseController.updateLicense);
router.delete('/:id', licenseController.deleteLicense);
router.put('/:id/renew', licenseController.renewLicense);
router.put('/:id/status', licenseController.updateLicenseStatus);

module.exports = router;