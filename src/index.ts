import { cors } from "@elysiajs/cors";
import { fromTypes, openapi } from "@elysiajs/openapi";
import { Elysia, t } from "elysia";
import { title } from "radash";
import invariant from "tiny-invariant";
import { getLatestVersion } from "./lib/db";

const PORT = process.env.PORT ?? 3000;
const { name: NAME, version: VERSION } = (await Bun.file(
	"package.json",
).json()) as { name: string; version: string };
invariant(NAME, "name is required");
invariant(VERSION, "version is required");

const app = new Elysia()
	.use(
		cors({
			origin: "*",
			methods: ["GET", "POST"], // OPTIONS is automatically handled by CORS
			allowedHeaders: ["Content-Type", "Authorization"],
			credentials: true,
		}),
	)
	.get("/ready", () => ({ status: "ready" as const }), {
		detail: {
			summary: "Ready check",
			description: "Returns ready status",
			tags: ["Health"],
		},
		response: {
			200: t.Object({ status: t.Literal("ready") }),
		},
	})
	.get("/live", () => ({ uptime: 1 + Math.floor(process.uptime()) }), {
		detail: {
			summary: "Uptime",
			description: "Returns uptime in seconds",
			tags: ["Health"],
		},
		response: {
			200: t.Object({ uptime: t.Number({ description: "Uptime in seconds" }) }),
		},
	})
	.get(
		"/about",
		async () => {
			const version = await getLatestVersion();
			return { about: { name: NAME, version } };
		},
		{
			detail: {
				summary: "About",
				description: "Returns about information",
				tags: ["Health"],
			},
			response: {
				200: t.Object({
					about: t.Object({ name: t.String(), version: t.String() }),
				}),
			},
		},
	)
	.use(
		openapi({
			path: "/docs",
			references: fromTypes(),
			documentation: {
				info: {
					title: `${title(NAME)} API`,
					description: `${title(NAME)} API`,
					version: VERSION,
					license: {
						name: "MIT",
						url: "https://opensource.org/licenses/MIT",
					},
				},
			},
		}),
	)
	.get("/", () => "Bun Elysia 🦊", {
		detail: {
			hide: true,
		},
	});

// Only start the server if this file is run directly (not imported)
if (import.meta.main) {
	app.listen(PORT);
	console.log(
		`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
	);
}

export { app };
