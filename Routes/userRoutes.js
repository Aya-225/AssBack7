import express from 'express'
import User from '../Models/user.js'

const router = express.Router()


router.post('/signup', async (req, res) => {
    try {
        const { name, email, password, role } = req.body

    if (!email) {
            return res.status(400).json({ message: 'Email is required' })
        }
        const existingUser = await User.findOne({ where: { email } })
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists' })
        }

 
        const newUser = User.build({ name, email, password, role })
        await newUser.save()
        res.status(201).json(newUser)

    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})


router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params

        let user = await User.findByPk(id)

        if (!user) {
            user = await User.create({ id, ...req.body }, { validate: false })
            return res.status(201).json(user)
        }

        await user.update(req.body, { validate: false })
        res.json(user)

    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})


router.get('/by-email', async (req, res) => {
    try {
        const { email } = req.query
        const user = await User.findOne({ where: { email } })
        if (!user) return res.status(404).json({ message: 'User not found' })
        res.json(user)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})


router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params
        const user = await User.findByPk(id, {
            attributes: { exclude: ['role'] }
        })
        if (!user) return res.status(404).json({ message: 'User not found' })
        res.json(user)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

export default router
