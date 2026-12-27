import pkg from "../package.json";

const args = process.argv.slice(2);

if (args.includes("--version") || args.includes("-v")) {
  console.log(pkg.version);
  process.exit(0);
}

if (args.includes("--healthcheck")) {
  const port = process.env.PORT || "7026";
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/live`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      process.exit(1);
    }
    const body: unknown = await res.json();
    const ok =
      typeof body === "object" &&
      body !== null &&
      "status" in body &&
      (body as { status?: unknown }).status === "ok";
    process.exit(ok ? 0 : 1);
  } catch {
    process.exit(1);
  }
}

// Dynamic specifier keeps tsconfig.scripts.json green while Bun AOT resolves
// the bundled standalone ./server.js entry from .next/standalone/scripts/.
const serverEntry = ["..", "server.js"].join("/");
await import(serverEntry);
