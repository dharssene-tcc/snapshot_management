import { DataTypes } from "sequelize";
import { sequelize } from "../../config/database";

export const Snapshot = sequelize.define(
    'Snapshot',
    {
        snapshot_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        date_type: {
            type: DataTypes.STRING,
        },
        date: {
            type: DataTypes.DATEONLY,
        },
        description: {
            type: DataTypes.TEXT,
        },
        quarter_flag: {
            type: DataTypes.STRING,
        },
    },
    {
        tableName: 'snapshots',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',

    }
)