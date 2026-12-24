import { StatusScreen } from "@/components/shared/status-screen";

export default function AnimeNotFound() {
  return (
    <div className="max-h-dvh min-w-0 flex-1 overflow-y-auto">
      <StatusScreen
        code="404"
        title="Anime not found"
        message="This anime doesn't exist (yet?)."
      />
    </div>
  );
}
