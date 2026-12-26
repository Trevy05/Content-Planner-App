import Link from "next/link";
import { logout } from "./ideas/actions";

type AppHeaderProps = {
  userDisplayName: string;
};

export default function AppHeader({ userDisplayName }: AppHeaderProps) {
  return (
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-3xl font-bold">Content Planner</h1>
        <p className="text-gray-600">Signed in as {userDisplayName}</p>
      </div>

      <div className="flex-col md:flex-row gap flex-wrap">
        <Link href="/ideas" className="rounded-lg border px-4 py-2 text-sm">
          Ideas
        </Link>
        <Link href="/settings" className="rounded-lg border px-4 py-2 text-sm">
          Settings
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/ideas/new"
          className="rounded-lg bg-black text-white px-4 py-2"
        >
          New Idea
        </Link>

        <form action={logout}>
          <button type="submit" className="rounded-lg border px-4 py-2 text-sm">
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
