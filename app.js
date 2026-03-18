import express from 'express'
import sequelize from './Config/database.js'
import User from './Models/user.js'
import Post from './Models/post.js'
import Comment from './Models/comment.js' 
import userRoutes from './Routes/userRoutes.js'
import postRoutes from './Routes/postRoutes.js'
import commentRoutes from './Routes/commentRoutes.js'



User.hasMany(Post, { foreignKey: 'userId', onDelete: 'CASCADE' })
Post.belongsTo(User, { foreignKey: 'userId' })

User.hasMany(Comment, { foreignKey: 'userId', onDelete: 'CASCADE' })
Comment.belongsTo(User, { foreignKey: 'userId' })

Post.hasMany(Comment, { foreignKey: 'postId', onDelete: 'CASCADE' })
Comment.belongsTo(Post, { foreignKey: 'postId' })

const app = express()

app.use(express.json())
app.use('/users', userRoutes)
app.use('/posts', postRoutes)
app.use('/comments', commentRoutes)

try {
    await sequelize.authenticate()
    console.log("Database connected successfully")

    await sequelize.sync()
    console.log("Tables synced successfully")


} catch (error) {
    console.log("Database connection failed:", error)
}

app.listen(3000, () => {
    console.log("Server running on port 3000")
})
