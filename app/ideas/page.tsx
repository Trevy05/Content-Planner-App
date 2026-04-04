import Link from "next/link";
import { prisma } from "@/lib/prisma";
import IdeaStatusBadge from "./IdeaStatusBadge";
import DashboardCard from "./DashboardCard";
import StatusChart from "./StatusChart";

const PLATFORM_OPTIONS = ["YOUTUBE", "INSTAGRAM", "TIKTOK", "BLOG"] as const;
const STATUS_OPTIONS = [
  "IDEA",
  "SCRIPTING",
  "FILMING",
  "EDITING",
  "POSTED",
] as const;

type IdeasPageProps = {
  searchParams?: Promise<{
    q?: string;
    platform?: string;
    status?: string;
    success?: string;
  }>;
};

export default async function IdeasPage({ searchParams }: IdeasPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {};

  const success =
    typeof resolvedSearchParams.success === "string"
      ? resolvedSearchParams.success
      : "";

  const successMessage =
    success === "created"
      ? "Content idea created successfully."
      : success === "updated"
        ? "Content idea updated successfully."
        : success === "deleted"
          ? "Content idea deleted successfully."
          : "";
  const q =
    typeof resolvedSearchParams.q === "string"
      ? resolvedSearchParams.q.trim()
      : "";

  const platform =
    typeof resolvedSearchParams.platform === "string" &&
    PLATFORM_OPTIONS.includes(
      resolvedSearchParams.platform as (typeof PLATFORM_OPTIONS)[number],
    )
      ? resolvedSearchParams.platform
      : "";

  const status =
    typeof resolvedSearchParams.status === "string" &&
    STATUS_OPTIONS.includes(
      resolvedSearchParams.status as (typeof STATUS_OPTIONS)[number],
    )
      ? resolvedSearchParams.status
      : "";

  const ideas = await prisma.contentIdea.findMany({
    where: {
      ...(q
        ? {
            title: {
              contains: q,
              mode: "insensitive",
            },
          }
        : {}),
      ...(platform ? { platform } : {}),
      ...(status ? { status } : {}),
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const totalIdeas = ideas.length;
  const ideaCount = ideas.filter((idea) => idea.status === "IDEA").length;
  const filmingCount = ideas.filter((idea) => idea.status === "FILMING").length;
  const postedCount = ideas.filter((idea) => idea.status === "POSTED").length;
  const scriptingCount = ideas.filter(
    (idea) => idea.status === "SCRIPTING",
  ).length;
  const editingCount = ideas.filter((idea) => idea.status === "EDITING").length;

  const statusChartData = [
    { name: "Idea", count: ideaCount },
    { name: "Scripting", count: scriptingCount },
    { name: "Filming", count: filmingCount },
    { name: "Editing", count: editingCount },
    { name: "Posted", count: postedCount },
  ];

  return (
    <main className="max-w-5xl mx-auto p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Content Ideas</h1>
          <p className="text-sm text-gray-500 mt-2">
            Manage and track your content pipeline.
          </p>
        </div>

        <Link
          href="/ideas/new"
          className="rounded-lg bg-black text-white px-4 py-2"
        >
          New Idea
        </Link>
      </div>
      {successMessage ? (
        <div className="mt-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {successMessage}
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardCard label="Total Ideas" value={totalIdeas} />
        <DashboardCard label="Idea" value={ideaCount} />
        <DashboardCard label="Filming" value={filmingCount} />
        <DashboardCard label="Posted" value={postedCount} />
      </div>

      <div className="mt-6">
        <StatusChart data={statusChartData} />
      </div>

      <form className="mt-6 flex flex-wrap items-end gap-4 rounded-xl border p-4">
        <div>
          <label htmlFor="q" className="block text-sm font-medium">
            Search Title
          </label>
          <input
            id="q"
            name="q"
            type="text"
            defaultValue={q}
            placeholder="Search ideas..."
            className="mt-2 rounded-lg border px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="platform" className="block text-sm font-medium">
            Platform
          </label>
          <select
            id="platform"
            name="platform"
            defaultValue={platform}
            className="mt-2 rounded-lg border px-3 py-2"
          >
            <option value="">All platforms</option>
            <option value="YOUTUBE">YouTube</option>
            <option value="INSTAGRAM">Instagram</option>
            <option value="TIKTOK">TikTok</option>
            <option value="BLOG">Blog</option>
          </select>
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium">
            Status
          </label>
          <select
            id="status"
            name="status"
            defaultValue={status}
            className="mt-2 rounded-lg border px-3 py-2"
          >
            <option value="">All statuses</option>
            <option value="IDEA">Idea</option>
            <option value="SCRIPTING">Scripting</option>
            <option value="FILMING">Filming</option>
            <option value="EDITING">Editing</option>
            <option value="POSTED">Posted</option>
          </select>
        </div>

        <button
          type="submit"
          className="rounded-lg bg-black text-white px-4 py-2"
        >
          Apply
        </button>

        <Link href="/ideas" className="rounded-lg border px-4 py-2">
          Clear
        </Link>
      </form>

      <div className="mt-8 rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left">
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Platform</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Scheduled</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {ideas.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-10 text-center text-gray-500"
                >
                  <p className="text-lg font-medium">No ideas found</p>
                  <p className="text-sm mt-1">
                    Try adjusting your search or filters.
                  </p>
                </td>
              </tr>
            ) : (
              ideas.map((idea) => (
                <tr key={idea.id} className="border-t">
                  <td className="px-4 py-3">{idea.title}</td>
                  <td className="px-4 py-3">{idea.platform}</td>
                  <td className="px-4 py-3">
                    <IdeaStatusBadge
                      status={
                        idea.status as
                          | "IDEA"
                          | "SCRIPTING"
                          | "FILMING"
                          | "EDITING"
                          | "POSTED"
                      }
                    />
                  </td>
                  <td className="px-4 py-3">
                    {idea.scheduledDate
                      ? new Date(idea.scheduledDate).toLocaleDateString()
                      : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/ideas/${idea.id}/edit`}
                      className="text-sm font-medium underline"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
