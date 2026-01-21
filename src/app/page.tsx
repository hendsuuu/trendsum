import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-semibold">Trendsum</h1>
        <p className="text-muted-foreground">Trend dashboard lintas platform</p>
        <Button asChild>
          <Link href="/dashboard">Open Dashboard</Link>
        </Button>
      </div>
    </main>
  );
}
