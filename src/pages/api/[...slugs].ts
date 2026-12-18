import openapi from "@elysia/openapi";
import { Elysia, t } from "elysia";
import othello4x4 from "./othello4x4.ts";

const app = new Elysia({
	prefix: "api",
})
	.use(openapi())
	.post("/4x4", othello4x4, {
		body: t.Object({
			board: t.Object({
				black: t.Integer(),
				white: t.Integer()
			}),
			move: t.Union([
				t.Literal("black"),
				t.Literal("white"),
			])
		})
	})

const handle = ({ request }: { request: Request }) => app.handle(request);

export const GET = handle;
export const POST = handle;
