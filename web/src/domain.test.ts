import { it, expect } from "vitest";
import * as domain from "./domain";
it("shows resolution first", () =>
  expect(domain.status({ resolved: true, priority: "High" })).toBe("Resolved"));
