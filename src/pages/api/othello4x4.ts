import { sse } from "elysia";

export default function* () {
    yield sse("meow")
}
