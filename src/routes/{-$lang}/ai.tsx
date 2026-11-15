import { createFileRoute } from "@tanstack/react-router";
import { AiCheck } from "../../components/AiCheck";
import { Shell } from "../../components/Shell";
import { pageHead } from "../../content/head";
import { langFromParam } from "../../i18n";

export const Route = createFileRoute("/{-$lang}/ai")({
  head: ({ params }) => pageHead(langFromParam(params.lang) ?? "is", "ai"),
  component: AiPage,
});

function AiPage() {
  return (
    <Shell page="ai">
      <AiCheck />
    </Shell>
  );
}
