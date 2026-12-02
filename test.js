
import { test } from "node:test";
import assert from "node:assert/strict";
import { handler } from "./index.mjs";
import fs from "node:fs";

test("Lambda handler executes successfully", async () => {
    const event = JSON.parse(
        fs.readFileSync("./event.json", "utf-8")
    );

    const response = await handler(event);

    assert.ok(response, "Handler should return a response");

    console.log("Lambda Response:", response);
});
