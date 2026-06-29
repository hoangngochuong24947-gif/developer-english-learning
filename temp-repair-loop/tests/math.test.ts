import { describe, it, expect } from "vitest";
import { add } from "../src/math.js";

describe("add", () => {
  it("should return 3 when adding 1 + 2", () => {
    expect(add(1, 2)).toBe(3); // 🐛 fails because add returns -1, not 3
  });
});
