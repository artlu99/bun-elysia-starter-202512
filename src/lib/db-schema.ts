import { sqliteTable, text } from "drizzle-orm/sqlite-core";

export const about = sqliteTable("about", {
	version: text("version").primaryKey(),
});
