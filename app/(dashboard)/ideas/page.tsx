import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import IdeaStatusBadge from "./IdeaStatusBadge";
import DashboardCard from "./DashboardCard";
import StatusChart from "./StatusChart";
import { getCurrentUserOrRedirect } from "@/lib/current-user";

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
    page?: string;
    platform?: string;
    status?: string;
    success?: string;
  }>;
};

export default async function IdeasPage({ searchParams }: IdeasPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {};

  const pageSize = 10;

  const page = Number(resolvedSearchParams.page ?? "1");

  const pageNumber = Number.isInteger(page) && page > 0 ? page : 1;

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

  const currentUser = await getCurrentUserOrRedirect();

  const prismaWhere: Prisma.ContentIdeaWhereInput = {
    userId: currentUser.id,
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
  };

  const totalMatchingIdeas = await prisma.contentIdea.count({
    where: prismaWhere,
  });

  const totalPages = Math.max(1, Math.ceil(totalMatchingIdeas / pageSize));

  const currentPage = Math.min(pageNumber, totalPages);

  const skip = (currentPage - 1) * pageSize;

  const ideas = await prisma.contentIdea.findMany({
    skip: skip,
    take: pageSize,
    where: prismaWhere,
    orderBy: {
      createdAt: "desc",
    },
  });

  function buildPageUrl(targetPage: number) {
    const params = new URLSearchParams();

    if (q) {
      params.set("q", q);
    }

    if (platform) {
      params.set("platform", platform);
    }

    if (status) {
      params.set("status", status);
    }

    params.set("page", targetPage.toString());

    return `/ideas?${params.toString()}`;
  }

  const statusGroups = await prisma.contentIdea.groupBy({
    by: ["status"],
    where: { userId: currentUser.id },
    _count: { _all: true },
  });

  const ideaCount =
    statusGroups.find((stat) => stat.status === "IDEA")?._count._all ?? 0;
  const filmingCount =
    statusGroups.find((stat) => stat.status === "FILMING")?._count._all ?? 0;
  const postedCount =
    statusGroups.find((stat) => stat.status === "POSTED")?._count._all ?? 0;
  const scriptingCount =
    statusGroups.find((stat) => stat.status === "SCRIPTING")?._count._all ?? 0;
  const editingCount =
    statusGroups.find((stat) => stat.status === "EDITING")?._count._all ?? 0;

  const totalIdeas = statusGroups.reduce(
    (total, group) => total + group._count._all,
    0,
  );

  const statusChartData = [
    { name: "Idea", count: ideaCount },
    { name: "Scripting", count: scriptingCount },
    { name: "Filming", count: filmingCount },
    { name: "Editing", count: editingCount },
    { name: "Posted", count: postedCount },
  ];

  const isCollectionEmpty = totalIdeas === 0;

  const isSearchEmpty = totalMatchingIdeas === 0 && totalIdeas > 0;

  return (
    <main className="max-w-5xl mx-auto p-8">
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
            <tr className="text-left text-blue-900">
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Platform</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Scheduled</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isCollectionEmpty || isSearchEmpty ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-10 text-center text-gray-500"
                >
                  {isSearchEmpty ? (
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <p className="text-lg font-medium">No matching ideas</p>
                        <p className="text-sm">
                          Try adjusting your search or filters.
                        </p>
                      </div>
                      <Link
                        href="/ideas"
                        className="inline-block px-4 py-2 rounded-lg border hover:bg-gray-100 transition-colors"
                      >
                        Clear Filters
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <p className="text-lg font-medium">No ideas yet</p>
                        <p className="text-sm">
                          Create your first content idea to get started.
                        </p>
                      </div>

                      <Link
                        href="/ideas/new"
                        className="inline-block px-4 py-2 rounded-lg border hover:bg-gray-100 transition-colors"
                      >
                        Create Idea
                      </Link>
                    </div>
                  )}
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
        <div className="flex justify-between items-center p-4 mt-6 border rounded-lg">
          {currentPage > 1 ? (
            <Link
              className="px-4 py-2 border rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors hover:text-yellow-500"
              href={buildPageUrl(currentPage - 1)}
            >
              Previous
            </Link>
          ) : (
            <span className="px-4 py-2 border rounded-lg text-sm font-medium opacity-50">
              Previous
            </span>
          )}

          <span>
            Page {currentPage} of {totalPages}
          </span>
          {currentPage < totalPages ? (
            <Link
              className="px-4 py-2 border rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors hover:text-yellow-500"
              href={buildPageUrl(currentPage + 1)}
            >
              Next
            </Link>
          ) : (
            <span className="px-4 py-2 border rounded-lg text-sm font-medium opacity-50">
              Next
            </span>
          )}
        </div>
      </div>
    </main>
  );
}
