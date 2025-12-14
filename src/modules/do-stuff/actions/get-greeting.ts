import { createServerFn } from "@tanstack/react-start";
import z from "zod";

export const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

const results = [] as string[];

export const serverAction_getGreeting = createServerFn()
  .inputValidator(
    z.object({
      name: z.string(),
    }),
  )
  .handler(async ({ data }) => {
    // await sleep(3000);

    const greeting = `Hello, ${data.name}`;

    results.push(greeting);

    return greeting;
  });

export const serverAction_getAllGreetings = createServerFn().handler(
  async () => {
    // await sleep(3000);

    if (Math.random() > 0.5) {
      throw new Error("something went terribly wrong");
    }

    return results;
  },
);
