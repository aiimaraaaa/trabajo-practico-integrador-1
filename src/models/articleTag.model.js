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



  


// TODO 4: Relacionar `SongModel` con `PlaylistModel` (N:M): una canción puede estar en muchas playlists, a través de la tabla intermedia `PlaylistSongModel`. Alias: `playlists`. Debe usar los campos `song_id` (apunta a la canción) y `playlist_id` (apunta a la playlist) de `PlaylistSongModel`.
// SongModel.belongsToMany(PlaylistModel, {
//   as: "playlists",
//   through: PlaylistSongModel,
//   foreignKey: "song_id",
//   otherKey: "playlist_id",
// });
);