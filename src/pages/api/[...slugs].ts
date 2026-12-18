import { Elysia, t } from "elysia";

const app = new Elysia({
	prefix: "api",
}).get("/4x4", () => "hi");

const handle = ({ request }: { request: Request }) => app.handle(request);

export const GET = handle;
export const POST = handle;
