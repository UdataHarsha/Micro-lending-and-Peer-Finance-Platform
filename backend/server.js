require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const { User, Loan, Repayment } = require('./models');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

const authenticate = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    res.status(403).json({ error: 'Invalid Token' });
  }
};

app.post('/api/auth/mock', async (req, res) => {
  const { name, email, role } = req.body;
  try {
    let user = await User.findOne({ email });
    if (!user) {
      const simulatedScore = Math.floor(Math.random() * (850 - 300 + 1)) + 300;
      user = await User.create({ name, email, role, creditScore: simulatedScore });
    }
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/loans', authenticate, async (req, res) => {
  if (req.user.role !== 'borrower') return res.status(403).json({ error: 'Forbidden' });
  const { amount, termMonths } = req.body;
  try {
    const userData = await User.findById(req.user.id);
    let baseRate = 0.15;
    if (userData.creditScore > 750) baseRate = 0.08;
    else if (userData.creditScore > 650) baseRate = 0.12;

    const loan = await Loan.create({
      borrower: req.user.id,
      amount,
      interestRate: baseRate,
      termMonths,
      status: 'pending'
    });
    res.status(201).json(loan);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/loans/marketplace', authenticate, async (req, res) => {
  try {
    const loans = await Loan.find({ status: 'pending' }).populate('borrower', 'name creditScore');
    res.json(loans);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/loans/:id/invest', authenticate, async (req, res) => {
  if (req.user.role !== 'lender') return res.status(403).json({ error: 'Forbidden' });
  try {
    const loan = await Loan.findById(req.params.id);
    if (!loan || loan.status !== 'pending') return res.status(400).json({ error: 'Loan unavailable' });

    loan.lender = req.user.id;
    loan.status = 'active';
    await loan.save();

    const monthlyPrincipal = loan.amount / loan.termMonths;
    const monthlyInterest = (loan.amount * loan.interestRate) / loan.termMonths;
    const totalMonthlyPayment = monthlyPrincipal + monthlyInterest;

    for (let i = 1; i <= loan.termMonths; i++) {
      const dueDate = new Date();
      dueDate.setMonth(dueDate.getMonth() + i);
      await Repayment.create({
        loan: loan._id,
        amount: totalMonthlyPayment.toFixed(2),
        dueDate,
        status: 'unpaid'
      });
    }
    res.json({ message: 'Loan funded successfully', loan });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/repayments', authenticate, async (req, res) => {
  try {
    const userLoans = await Loan.find({
      $or: [{ borrower: req.user.id }, { lender: req.user.id }]
    });
    const loanIds = userLoans.map(l => l._id);
    const repayments = await Repayment.find({ loan: { $in: loanIds } }).populate('loan');
    res.json(repayments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/repayments/:id/pay', authenticate, async (req, res) => {
  try {
    const repayment = await Repayment.findById(req.params.id);
    if (!repayment) return res.status(404).json({ error: 'Repayment record not found' });
    repayment.status = 'paid';
    await repayment.save();

    const remaining = await Repayment.countDocuments({ loan: repayment.loan, status: 'unpaid' });
    if (remaining === 0) {
      await Loan.findByIdAndUpdate(repayment.loan, { status: 'repaid' });
    }
    res.json({ message: 'Payment recorded successfully', repayment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));