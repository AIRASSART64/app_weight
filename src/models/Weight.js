"use.strict";

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Weight extends Model {
        static associate(models) {
            Weight.belongsTo(models.User, {
                foreignKey: 'user_id',
                as: 'user'
            });

        }
    }


    Weight.init({
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'user',
                key: 'id'
            }
        },
        weight_kg: {
            type: DataTypes.DECIMAL(5, 2),
            allowNull: false
        },
        measured_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    }, {
        sequelize,
        modelName: "Weight", //le nom du model en javascript
        tableName: "weight", //le nom de la table en db
        underscored: true, // snake case => kamelcase
        timestamps: true, // gestion du created at et updated automatiquement
        createdAt: "created_at",
        updatedAt: "updated_at",
    }
    );
    return Weight;
}