import { Sequelize } from 'sequelize'

const sequelize = new Sequelize('assignment7', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
})

export default sequelize
