const express = require('express')
const Expense = require('../models/expense')
const auth = require('../middleware/auth')
const router = express.Router()

router.post('/expenses', auth, async (req, res) => {
    try {
        const expense = new Expense({ ...req.body, owner: req.user._id })
        await expense.save()
        res.status(200).send(expense)
    }
    catch (e) {
        res.status(400).send(e.message)
    }
})

router.get('/expenses', auth, async (req, res) => {
    try {
        const expenses = await Expense.find({ owner: req.user._id })
        res.status(200).send(expenses)
    }
    catch (e) {
        res.status(500).send(e.message)
    }
})

router.get('/expenses/:id', auth, async (req, res) => {
    try {
        const expense = await Expense.findOne({ _id: req.params.id, owner: req.user._id })
        if (!expense) {
            return res.status(404).send('Unable to find expense')
        }
        res.status(200).send(expense)
    }
    catch (e) {
        res.status(500).send(e.message)
    }
})

router.patch('/expenses/:id', auth, async (req, res) => {
    try {
        const expense = await Expense.findOneAndUpdate(
            { _id: req.params.id, owner: req.user._id },
            { ...req.body, owner: req.user._id },
            { new: true, runValidators: true }
        )
        if (!expense) {
            return res.status(404).send('Unable to find expense')
        }
        res.status(200).send(expense)
    }
    catch (e) {
        res.status(400).send(e.message)
    }
})

router.delete('/expenses/:id', auth, async (req, res) => {
    try {
        const expense = await Expense.findOneAndDelete({ _id: req.params.id, owner: req.user._id })
        if (!expense) {
            return res.status(404).send('Unable to find expense')
        }
        res.status(200).send(expense)
    }
    catch (e) {
        res.status(500).send(e.message)
    }
})

module.exports = router
