import { describe, expect, it } from "bun:test";
import { VERSION } from "@/lib/version";
import packageJson from "../../../package.json";

describe("version", () => {
  it("exports a version string", () => {
    expect(typeof VERSION).toBe("string");
    expect(VERSION).toMatch(/^\d+\.\d+\.\d+/);
  });

  it("matches package.json version", () => {
    expect(VERSION).toBe(packageJson.version);
  });
});
