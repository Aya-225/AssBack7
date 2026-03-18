import { DataTypes, Model } from 'sequelize'
import sequelize from '../Config/database.js'
import User from './user.js'
import Post from './post.js'

class Comment extends Model {}

Comment.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    content: {
        type: DataTypes.TEXT,
        allowNull: false
    },

    postId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Post,
            key: 'id'
        },
        onDelete: 'CASCADE'
    },

    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        },
        onDelete: 'CASCADE'
    }

}, {
    sequelize,
    modelName: 'Comment',
    timestamps: true
})

export default Comment