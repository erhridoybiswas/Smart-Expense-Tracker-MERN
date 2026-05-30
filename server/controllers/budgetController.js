const Budget = require('../models/Budget');
const Transaction = require('../models/Transaction');

exports.getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({ userId: req.user._id });
    // For each budget, compute spent amount
    const budgetsWithSpent = await Promise.all(budgets.map(async (budget) => {
      const [year, month] = budget.month.split('-');
      const start = new Date(year, month - 1, 1);
      const end = new Date(year, month, 0, 23, 59, 59);
      const spent = await Transaction.aggregate([
        { $match: { userId: req.user._id, type: 'expense', category: budget.category, date: { $gte: start, $lte: end } } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ]);
      const spentAmount = spent.length > 0 ? spent[0].total : 0;
      return { ...budget._doc, spent: spentAmount };
    }));
    res.json(budgetsWithSpent);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.setBudget = async (req, res) => {
  try {
    const { category, month, limit } = req.body;
    // Upsert: if exists, update, else create
    const budget = await Budget.findOneAndUpdate(
      { userId: req.user._id, category, month },
      { limit },
      { upsert: true, new: true }
    );
    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};