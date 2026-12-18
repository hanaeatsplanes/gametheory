import { Elysia, t } from "elysia";
import othello4x4 from "./othello4x4.ts";

const app = new Elysia({
	prefix: "api",
})
	.get("/", othello4x4)
	.post("/", ({ body }) => body, {
		body: t.Object({
			name: t.String(),
		}),
	});

const handle = ({ request }: { request: Request }) => app.handle(request);

export const GET = handle;
export const POST = handle;
