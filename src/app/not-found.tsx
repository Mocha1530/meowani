import { StatusScreen } from "@/components/shared/status-screen";

export default function NotFound() {
  return (
    <StatusScreen
      code="404"
      title="Page not found"
      message="This page doesn't exist (yet?)."
    />
  );
}
