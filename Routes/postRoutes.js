import express from 'express'
import User from '../Models/user.js'
import Post from '../Models/post.js'
import Comment from '../Models/comment.js'

const router = express.Router()

// Create new post
router.post('/', async (req, res) => {
    try {
        const { title, content, userId } = req.body

        if (!userId) {
            return res.status(400).json({ message: 'userId is required' })
        }

        const newPost = Post.build({ title, content, userId })
        await newPost.save()

        res.status(201).json(newPost)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

// Delete Post
router.delete('/:postId', async (req, res) => {
    try {
        const { postId } = req.params
        const { userId } = req.body

        const post = await Post.findByPk(postId)
        if (!post) return res.status(404).json({ message: 'Post not found' })

        if (post.userId != userId) {
            return res.status(403).json({ message: 'Not allowed to delete this post' })
        }

        await post.destroy()
        res.json({ message: 'Post deleted successfully' })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

//  details
router.get('/details', async (req, res) => {
    try {
        const posts = await Post.findAll({
            attributes: ['id', 'title'],
            include: [
                {
                    model: User,
                    attributes: ['id', 'name']
                },
                {
                    model: Comment,
                    attributes: ['id', 'content']
                }
            ]
        })

        res.json(posts)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

//  comment count
router.get('/comment-count', async (req, res) => {
    try {
        const posts = await Post.findAll({
            attributes: ['id', 'title'],
            raw: true
        })

        const counts = await Promise.all(
            posts.map(async (post) => {
                const count = await Comment.count({
                    where: { postId: post.id }
                })
                return { ...post, commentCount: count }
            })
        )

        res.json(counts)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

export default router