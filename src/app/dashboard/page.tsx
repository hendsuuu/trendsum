import TrendDashboard from "@/app/components/trend/TrendDashboard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Container from "../components/trend/layout/Container";
import { ModeToggle } from "@/components/mode-toggle";

export default function DashboardPage() {
  return (
    <Container className="p-6 space-y-6">
       <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Internet Trend Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Visualisasi tren lintas platform
          </p>
        </div>

        <ModeToggle />
      </div>

      <Tabs defaultValue="google" className="space-y-4">
        <TabsList>
          <TabsTrigger value="google" className="cursor-pointer">Google</TabsTrigger>
          <TabsTrigger value="tiktok" className="cursor-pointer">TikTok</TabsTrigger>
          <TabsTrigger value="instagram" className="cursor-pointer">Instagram</TabsTrigger>
          <TabsTrigger value="facebook" className="cursor-pointer">Facebook</TabsTrigger>
        </TabsList>

        <TabsContent value="google">
          <TrendDashboard platform="google" />
        </TabsContent>
        <TabsContent value="tiktok">
          <TrendDashboard platform="tiktok" />
        </TabsContent>
        <TabsContent value="instagram">
          <TrendDashboard platform="instagram" />
        </TabsContent>
        <TabsContent value="facebook">
          <TrendDashboard platform="facebook" />
        </TabsContent>
      </Tabs>
    </Container>
  );
}
