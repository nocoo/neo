import { bindings, defineConfig } from "cf/config";

export const COMPATIBILITY_DATE = "2025-03-01";
export const LOCAL_D1_DATABASE_ID = "00000000-0000-0000-0000-000000000000";

export default defineConfig((ctx) => {
  if (ctx.mode === "test") {
    return {
      worker: {
        name: "neo-worker",
        compatibilityDate: COMPATIBILITY_DATE,
        entrypoint: "src/index.ts",
        env: {
          DB: bindings.d1({
            name: "neo-db-test",
            id: process.env.CLOUDFLARE_D1_DATABASE_ID_TEST ?? LOCAL_D1_DATABASE_ID,
          }),
          ENVIRONMENT: bindings.text("test"),
        },
      },
    };
  }

  if (ctx.mode === "dev") {
    return {
      worker: {
        name: "neo-worker",
        compatibilityDate: COMPATIBILITY_DATE,
        entrypoint: "src/index.ts",
        env: {
          DB: bindings.d1({
            name: "neo-db",
            id: process.env.CLOUDFLARE_D1_DATABASE_ID ?? LOCAL_D1_DATABASE_ID,
          }),
          ENVIRONMENT: bindings.text("development"),
        },
      },
    };
  }

  return {
    ...(process.env.CLOUDFLARE_ACCOUNT_ID ? { accountId: process.env.CLOUDFLARE_ACCOUNT_ID } : {}),
    worker: {
      name: "neo-worker",
      compatibilityDate: COMPATIBILITY_DATE,
      entrypoint: "src/index.ts",
      env: {
        DB: bindings.d1({
          name: "neo-db",
          id: process.env.CLOUDFLARE_D1_DATABASE_ID ?? LOCAL_D1_DATABASE_ID,
        }),
        ENVIRONMENT: bindings.text("production"),
        ENCRYPTION_KEY: bindings.secret(),
      },
    },
  };
});
