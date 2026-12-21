import { DataTypes } from "sequelize";
import { sequelize } from "../../config/database";

export const Snapshot = sequelize.define(
    "Snapshot",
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
        tableName: "snapshots",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at",
    }
);

export const getSnapshotsService = async () => {
    const data = await Snapshot.findAll({
        attributes: [
            "snapshot_id",
            "date_type",
            "date",
            "description",
            "quarter_flag",
            "updated_at",
        ],
        order: [["snapshot_id", "ASC"]],
    });

    return data.map((d) => d.toJSON());
};

export const createSnapshotService = async (data: {
    date_type: string;
    date: string;
    description: string;
    quarter_flag: string;
}) => {
    const snapshot = await Snapshot.create(data);
    return snapshot.toJSON();
};

export const updateSnapshotService = async (data: {
    snapshot_id: number;
    date_type: string;
    date: string;
    description: string;
    quarter_flag: string;
}) => {
    const { snapshot_id, ...values } = data;

    const [updatedCount] = await Snapshot.update(values, {
        where: { snapshot_id },
    });

    if (updatedCount === 0) {
        throw new Error("Snapshot not found!");
    }

    const updated = await Snapshot.findByPk(snapshot_id);

    return updated?.toJSON();
};