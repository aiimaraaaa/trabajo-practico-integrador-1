import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

// Modelo Article (1:N con User, N:M con Tag)
export const Article = sequelize.define(
  "Article",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: { len: [3, 200] },
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { len: [50, 10000] },
    },
    excerpt: {
      type: DataTypes.STRING(500),
      allowNull: true,
      validate: { len: [0, 500] },
    },
    status: {
      type: DataTypes.ENUM("published", "archived"),
      defaultValue: "published",
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "Users", key: "id" },
    },
  },
  { timestamps: true, paranoid: true, tableName: "Articles" },



// RELACIÓN 1:N (Uno a Muchos)

// User.hasMany: Un usuario tiene muchos artículos.
// Article.belongsTo: Un artículo pertenece a un solo usuario (autor).
// La clave foránea (userId) se guarda en la tabla Article.
// User.hasMany(Article, { foreignKey: "userId", as: "articles", onDelete: "CASCADE" });
// Article.belongsTo(User, { foreignKey: "userId", as: "author" });


// RELACIÓN N:M (Muchos a Muchos) -> Article ↔ Tag

// Se usa la tabla intermedia ArticleTag (through).
// Article.belongsToMany(Tag, {
//   through: ArticleTag,
//   foreignKey: "articleId",
//   as: "tags",
//   onDelete: "CASCADE",
// });
// Tag.belongsToMany(Article, {
//   through: ArticleTag,
//   foreignKey: "tagId",
//   as: "articles",
// });




// TODO 2: Relacionar `UserModel` y `PlaylistModel` (1:N, en ambos sentidos): un usuario tiene muchas playlists y cada playlist pertenece a un usuario. Alias: `playlists` (desde `UserModel`) y `owner` (desde `PlaylistModel`). La relación debe usar el campo `owner_id` de `PlaylistModel` para unirlos.
// UserModel.hasMany(PlaylistModel, { as: "playlists", foreignKey: "owner_id" });
// PlaylistModel.belongsTo(UserModel, { as: "owner", foreignKey: "owner_id" });

);