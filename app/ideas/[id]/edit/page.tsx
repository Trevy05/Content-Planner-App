import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import EditIdeaForm from "./EditIdeaForm";

type EditIdeaPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditIdeaPage({ params }: EditIdeaPageProps) {
  const { id } = await params;
  const ideaId = parseInt(id, 10);

  if (Number.isNaN(ideaId)) {
    notFound();
  }

  const idea = await prisma.contentIdea.findUnique({
    where: {
      id: ideaId,
    },
  });

  if (!idea) {
    notFound();
  }

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold">Edit Content Idea</h1>
      <p className="text-sm text-gray-500 mt-2">
        Update your content idea details.
      </p>

      <EditIdeaForm
        idea={{
          id: idea.id,
          title: idea.title,
          platform: idea.platform,
          status: idea.status,
          scheduledDate: idea.scheduledDate
            ? new Date(idea.scheduledDate).toISOString().split("T")[0]
            : "",
          notes: idea.notes ?? "",
        }}
      />
    </main>
  );
}
