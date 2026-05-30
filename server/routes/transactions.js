const express = require('express');
const { check } = require('express-validator');
const { getTransactions, addTransaction, updateTransaction, deleteTransaction } = require('../controllers/transactionController');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.use(protect);

router.route('/')
  .get(getTransactions)
  .post([
    check('type', 'Type must be income or expense').isIn(['income', 'expense']),
    check('amount', 'Amount is required and must be a number').isNumeric(),
    check('category', 'Category is required').notEmpty(),
  ], addTransaction);

router.route('/:id')
  .put(updateTransaction)
  .delete(deleteTransaction);

module.exports = router;