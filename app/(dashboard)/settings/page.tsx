import { getCurrentUserOrRedirect } from "@/lib/current-user";
import SettingsForm from "./SettingsForm";

type SettingsPageProps = {
  searchParams?: Promise<{
    success?: string;
  }>;
};

export default async function SettingsPage({
  searchParams,
}: SettingsPageProps) {
  const currentUser = await getCurrentUserOrRedirect();

  const resolvedSearchParams = searchParams ? await searchParams : {};

  const success =
    typeof resolvedSearchParams.success === "string"
      ? resolvedSearchParams.success
      : "";

  const successMessage =
    success === "profile-updated" ? "Display Name updated successfully." : "";

  return (
    <main className="max-w-md mx-auto p-6">
      {successMessage ? (
        <div className="mt-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {successMessage}
        </div>
      ) : null}
      <h1 className="text-2xl font-bold mb-6">Settings</h1>
      <p>Manage Your profile Information</p>
      <SettingsForm initialName={currentUser.name ?? ""} />
    </main>
  );
}
