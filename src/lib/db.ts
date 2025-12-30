import { Database } from "bun:sqlite";
import { desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/bun-sqlite";
import { first } from "radash";
import invariant from "tiny-invariant";
import { about } from "./db-schema";

const sqlite = new Database("./db/store.db3", { strict: true });
export const db = drizzle({ client: sqlite });

export const getLatestVersion = async () => {
	const result = await db.select().from(about).orderBy(desc(about.version));
	const firstRow = first(result);
	invariant(firstRow, "Version not found");
	return firstRow.version;
};