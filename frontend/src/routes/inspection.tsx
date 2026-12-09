import { createFileRoute } from "@tanstack/react-router";
import { AIVision } from "@/components/conveyor/AIVision";
import { ConveyorHealth } from "@/components/conveyor/ConveyorHealth";
import { BeltCondition } from "@/components/conveyor/BeltCondition";
import { SensorTelemetry } from "@/components/conveyor/SensorTelemetry";

const title = "Live Belt Inspection — ConveyorGuard AI";
const description =
  "Real-time AI vision defect detection, conveyor health status, splice joint condition, and live sensor telemetry.";

export const Route = createFileRoute("/inspection")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
  }),
  component: InspectionPage,
});

function InspectionPage() {
  return (
    <main className="mx-auto w-full max-w-[1800px] space-y-6 px-3 py-4 sm:px-6 sm:py-6">
      <h1 className="sr-only">ConveyorGuard AI — Live Conveyor Belt Inspection</h1>

      {/* Combined AI Vision (3/4th screen) and Conveyor Health (1/4th screen) */}
      <div id="ai-vision-section" className="grid items-start gap-6 lg:grid-cols-12">
        <div className="lg:col-span-9 xl:col-span-9">
          <AIVision />
        </div>
        <div className="lg:col-span-3 xl:col-span-3">
          <ConveyorHealth />
        </div>
      </div>

      {/* Belt Condition */}
      <BeltCondition />

      {/* Live Sensor Telemetry (includes time-range controls) */}
      <SensorTelemetry />
    </main>
  );
}
