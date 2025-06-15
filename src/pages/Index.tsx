import GreenhouseViewer from "@/components/GreenhouseViewer";
import RequirementsTable from "@/components/RequirementsTable";
import IsometricGreenhouseWireframe from "@/components/IsometricGreenhouseWireframe";

const Index = () => {
  return (
    <div className="w-full min-h-screen bg-background flex flex-col items-center py-8 space-y-10">
      <header className="w-full max-w-6xl flex flex-col items-center space-y-4 mb-6">
        <h1 className="text-4xl font-bold tracking-tight">Blueberry Greenhouse Designer (Wireframe)</h1>
        <p className="text-muted-foreground text-lg">
          Isometric grid engine (SVG) with Steam Valley palette + SolidWorks clarity
        </p>
      </header>
      {/* Show new wireframe as milestone 1 */}
      <IsometricGreenhouseWireframe />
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
