import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

// Modelo ArticleTag (tabla intermedia N:M)
export const ArticleTag = sequelize.define(
  "ArticleTag",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    articleId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "Articles", key: "id" },
    },
    tagId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "Tags", key: "id" },
    },
  },
  { timestamps: true, tableName: "ArticleTags" },



  //TODO 2: Relacionar `UserModel` y `PlaylistModel` (1:N, en ambos sentidos): un usuario tiene muchas playlists y cada playlist pertenece a un usuario. Alias: `playlists` (desde `UserModel`) y `owner` (desde `PlaylistModel`). La relación debe usar el campo `owner_id` de `PlaylistModel` para unirlos.
// UserModel.hasMany(PlaylistModel, { as: "playlists", foreignKey: "owner_id" });
// PlaylistModel.belongsTo(UserModel, { as: "owner", foreignKey: "owner_id" });

);