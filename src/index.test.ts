import { describe, expect, it } from "bun:test";
import { app } from "./index";

describe("health endpoints", async () => {
	it("ready endpoint returns ready status", async () => {
		const response = await app.handle(new Request("http://localhost/ready"));

		expect(response.status).toBe(200);
		const body = await response.json();
		expect(body).toEqual({ status: "ready" });
	});
	it("live endpoint returns uptime", async () => {
		const response = await app.handle(new Request("http://localhost/live"));

		expect(response.status).toBe(200);
		const body = await response.json();
		expect(body).toEqual({ uptime: expect.any(Number) });
	});
	it("about endpoint returns about information", async () => {
		const response = await app.handle(new Request("http://localhost/about"));

		expect(response.status).toBe(200);
		const body = await response.json();
		expect(body).toEqual({ about: { name: expect.any(String), version: expect.any(String) } });
	});
});
