const { DataTypes } = require('sequelize');
const sequelize = require('./index');

const Post = sequelize.define(
    'Post',
    {
        title: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: true,
        }
    }, 
    {
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        modelName: 'post',
        tableName: 'posts'
    }
)

module.exports = Post;