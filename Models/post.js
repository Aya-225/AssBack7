import { DataTypes, Model } from 'sequelize'
import sequelize from '../Config/database.js'
import User from './user.js'

class Post extends Model {}

Post.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    title: {
        type: DataTypes.STRING,
        allowNull: false
    },

    content: {
        type: DataTypes.TEXT,
        allowNull: false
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
    modelName: 'Post',
    timestamps: true,
    paranoid: true
})

export default Post