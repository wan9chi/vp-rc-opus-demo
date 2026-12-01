import { expect, test } from "vite-plus/test";
import { greet } from "./greet";

test("greet", () => {
  expect(greet("x")).toBe("Hello, x!");
});
