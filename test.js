

import { handler } from "./index.mjs";
import fs from "fs";

async function testLambda() {
    try {
        // Read event.json
        const event = JSON.parse(
            fs.readFileSync("./event.json", "utf-8")
        );

        // Execute Lambda handler
        const response = await handler(event);

        console.log("Lambda Response:");
        console.log(response);

    } catch (error) {
        console.error("Lambda Test Failed:", error);
    }
}

testLambda();
