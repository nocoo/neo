import { Link } from "@nocoo/basalt/components/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-basalt-background">
      <h1 className="text-basalt-10xl leading-none font-light text-basalt-muted-foreground tracking-tight select-none">
        404
      </h1>
      <Link href="/" className="mt-6">
        Back to home
      </Link>
    </div>
  );
}
