import express from 'express'
import Comment from '../Models/comment.js'
import Post from '../Models/post.js'
import User from '../Models/user.js'
import { Op } from 'sequelize'

const router = express.Router()

//  bulk create
router.post('/', async (req, res) => {
    try {
        const commentsData = req.body

        const newComments = await Comment.bulkCreate(commentsData, {
            validate: true
        })

        res.status(201).json(newComments)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

//  update comment
router.patch('/:commentId', async (req, res) => {
    try {
        const { commentId } = req.params
        const { userId, content } = req.body

        if (!content) {
            return res.status(400).json({ message: 'content is required' })
        }

        const comment = await Comment.findByPk(commentId)

        if (!comment) {
            return res.status(404).json({ message: 'Comment not found' })
        }

        if (comment.userId != userId) {
            return res.status(403).json({ message: 'Not allowed to update this comment' })
        }

        comment.content = content
        await comment.save()

        res.json(comment)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

//  find or create
router.post('/find-or-create', async (req, res) => {
    try {
        const { content, postId, userId } = req.body

        const [comment, created] = await Comment.findOrCreate({
            where: { content, postId, userId },
            defaults: { content, postId, userId }
        })

        res.json({ comment, created })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

//  search + count
router.get('/search', async (req, res) => {
    try {
        const { word } = req.query

        if (!word) {
            return res.status(400).json({ message: 'word query is required' })
        }

        const { count, rows } = await Comment.findAndCountAll({
            where: {
                content: { [Op.like]: `%${word}%` }
            }
        })

        res.json({ count, comments: rows })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

//  newest comments
router.get('/newest/:postId', async (req, res) => {
    try {
        const { postId } = req.params

        const comments = await Comment.findAll({
            where: { postId },
            order: [['createdAt', 'DESC']],
            limit: 3
        })

        res.json(comments)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

//  comment details
router.get('/details/:id', async (req, res) => {
    try {
        const { id } = req.params

        const comment = await Comment.findByPk(id, {
            include: [
                { model: User, attributes: ['id', 'name'] },
                { model: Post, attributes: ['id', 'title'] }
            ]
        })

        if (!comment) {
            return res.status(404).json({ message: 'Comment not found' })
        }

        res.json(comment)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

export default router