import { describe, it, expect } from "vitest";
import { pick } from "./i18n";

describe("pick", () => {
  it("returns zh value for zh locale", () => {
    expect(pick({ zh: "你好", en: "Hi" }, "zh")).toBe("你好");
  });

  it("returns en value for en locale", () => {
    expect(pick({ zh: "你好", en: "Hi" }, "en")).toBe("Hi");
  });

  it("falls back to zh when en is empty", () => {
    expect(pick({ zh: "你好", en: "" }, "en")).toBe("你好");
  });
});
