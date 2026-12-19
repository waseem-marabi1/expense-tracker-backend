const express = require('express')
const User = require('../models/user')
const auth = require('../middleware/auth')
const router = express.Router()

router.post('/users', async (req, res) => {
    try {
        const user = new User(req.body)
        const token = await user.generateToken()
        res.status(200).send({ user, token })
    }
    catch (e) {
        res.status(400).send(e.message)
    }
})

router.post('/login', async (req, res) => {
    try {
        const user = await User.findByCredentials(req.body.email, req.body.password)
        const token = await user.generateToken()
        res.status(200).send({ user, token })
    }
    catch (e) {
        res.status(400).send(e.message)
    }
})

router.get('/profile', auth, async (req, res) => {
    res.status(200).send(req.user)
})

router.patch('/profile', auth, async (req, res) => {
    try {
        const updates = ['username', 'age', 'monthlyBudget', 'password']

        updates.forEach((ele) => {
            if (req.body[ele] !== undefined) {
                req.user[ele] = req.body[ele]
            }
        })

        await req.user.save()
        res.status(200).send(req.user)
    }
    catch (e) {
        res.status(400).send(e.message)
    }
})

router.delete('/profile', auth, async (req, res) => {
    try {
        await User.findByIdAndDelete(req.user._id)
        res.status(200).send(req.user)
    }
    catch (e) {
        res.status(500).send(e.message)
    }
})

router.delete('/logout', auth, async (req, res) => {
    try {
        req.user.tokens = req.user.tokens.filter((el) => {
            return el !== req.token
        })
        await req.user.save()
        res.status(200).send()
    }
    catch (e) {
        res.status(500).send(e.message)
    }
})

router.delete('/logoutAll', auth, async (req, res) => {
    try {
        req.user.tokens = []
        await req.user.save()
        res.status(200).send()
    }
    catch (e) {
        res.status(500).send(e.message)
    }
})

module.exports = router
