import { ProjectLinks } from "@nocoo/basalt/components/app-header";
import { LoginBadge, LoginProviderButton, LoginScreen } from "@nocoo/basalt/components/login-badge";
import { headers } from "next/headers";
import Image from "next/image";
import { redirect } from "next/navigation";
import { auth, signIn } from "@/auth";
import { ThemeToggle } from "@/components/theme-toggle";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }

  const { callbackUrl } = await searchParams;

  const now = new Date();
  const badgeId = `ID ${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}${String(now.getUTCDate()).padStart(2, "0")}`;

  return (
    <LoginScreen
      actions={
        <>
          <ProjectLinks github="nocoo/neo" hexly="neo" name="Neo" />
          <ThemeToggle aria-label="Toggle theme" />
        </>
      }
      footer={
        <footer
          data-testid="login-footer"
          className="pb-[calc(1rem+env(safe-area-inset-bottom,0px))]"
        >
          Powered by{" "}
          <a
            href="https://github.com/nocoo/neo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-basalt-primary hover:text-basalt-primary/80 transition-colors"
          >
            neo
          </a>
        </footer>
      }
    >
      <LoginBadge
        brandName="neo."
        brandLogo={
          <Image
            src="/logo-24.png"
            alt="Neo"
            width={16}
            height={16}
            className="size-4 object-contain"
          />
        }
        roleLabel="2FA"
        badgeId={badgeId}
        mark={
          <Image
            src="/logo-80.png"
            alt="Neo"
            width={80}
            height={80}
            className="size-12 object-contain"
          />
        }
        title="Secure 2FA"
        subtitle="Sign in to manage your secrets"
        status="End-to-end encrypted"
        statusTone="success"
      >
        <form
          className="w-full"
          action={async () => {
            "use server";
            const h = await headers();
            const proto = h.get("x-forwarded-proto") || "http";
            const host = h.get("x-forwarded-host") || h.get("host") || "localhost:7026";
            const path = callbackUrl?.startsWith("/") ? callbackUrl : "/dashboard";
            const redirectTo = `${proto}://${host}${path}`;
            await signIn("google", { redirectTo });
          }}
        >
          <LoginProviderButton type="submit" provider="google">
            Continue with Google
          </LoginProviderButton>
        </form>
      </LoginBadge>
    </LoginScreen>
  );
}
