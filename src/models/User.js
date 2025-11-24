"use.strict";

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class User extends Model {
        static associate(models) {
            User.hasMany(models.Weight, {
                foreignKey: 'user_id',
                as: 'weight'
            });

        }
    }

    User.init({
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING(155),
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },
        password_hash: {
            type: DataTypes.STRING(300),
            allowNull: false
        },
        pseudo: {
            type: DataTypes.STRING(155),
            allowNull: true
        },
        sex: {
            type: DataTypes.ENUM('F', 'M'),
            allowNull: true
        },
        size_cm: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        date_of_birth: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        role: {
            type: DataTypes.ENUM('user', 'admin'),
            allowNull: false,
            defaultValue: 'user'
        }
    }, {
        sequelize,
        modelName: "User", //le nom du model en javascript
        tableName: "user", //le nom de la table en db
        underscored: true, // snake case => kamelcase
        timestamps: true, // gestion du created at et updated automatiquement
        createdAt: "created_at",
        updatedAt: "updated_at",
    }
    );
    return User;
}