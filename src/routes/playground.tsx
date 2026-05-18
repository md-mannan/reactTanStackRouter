import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/playground")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div className="bg-green-200">Hello "/playground"!</div>;
}
