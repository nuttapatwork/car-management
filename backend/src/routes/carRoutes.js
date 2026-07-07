const express = require('express');
const router = express.Router();
const carController = require('../controllers/carController');

// จับคู่ HTTP Methods กับ Controller Functions
router.post('/', carController.createCar);       // Create
router.get('/', carController.getAllCars);       // Read All
router.get('/:id', carController.getCarById);    // Read One
router.put('/:id', carController.updateCar);     // Update
router.delete('/:id', carController.deleteCar);  // Delete

module.exports = router;