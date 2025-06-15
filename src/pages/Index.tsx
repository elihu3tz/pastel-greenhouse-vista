
import GreenhouseViewer from "@/components/GreenhouseViewer";
import RequirementsTable from "@/components/RequirementsTable";

const Index = () => {
  return (
    <div className="w-full min-h-screen bg-background flex flex-col items-center py-8 space-y-10">
      <header className="w-full max-w-6xl flex flex-col items-center space-y-4 mb-6">
        <h1 className="text-4xl font-bold tracking-tight">3D Greenhouse Viewer</h1>
        <p className="text-muted-foreground text-lg">
          Clean engineering visualization - modular, interactive, responsive
        </p>
      </header>
      <div className="flex flex-col items-center w-full max-w-6xl gap-3">
        <GreenhouseViewer />
      </div>
      <section className="w-full max-w-4xl mt-2">
        <RequirementsTable />
      </section>
    </div>
  );
};

export default Index;
