import Header from "@/components/common/Header";
import ProductionTrendTool from "@/components/analysis/ProductionTrendTool";
import PolicyArgumentTool from "@/components/analysis/PolicyArgumentTool";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 bg-background">
        <div className="container mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-8 lg:grid-cols-2">
            <ProductionTrendTool />
            <PolicyArgumentTool />
          </div>
        </div>
      </main>
    </div>
  );
}
