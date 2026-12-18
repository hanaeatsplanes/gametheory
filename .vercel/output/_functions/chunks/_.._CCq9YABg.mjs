import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { Elysia, t } from "elysia";
// src/pages/api/[...slugs].ts
var ____slugs__exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST
});
var app = new Elysia({ prefix: "api" }).get("/", () => "hi").post("/", ({ body }) => body, { body: t.Object({ name: t.String() }) });
var handle = ({ request }) => app.handle(request);
var GET = handle;
var POST = handle;
// \0virtual:astro:page:src/pages/api/[...slugs]@_@ts
var page = () => ____slugs__exports;
export { page };
