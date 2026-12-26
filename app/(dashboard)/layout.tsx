import { getCurrentUserOrRedirect } from "@/lib/current-user";
import AppHeader from "./AppHeader";

type DashboardLayoutProps = {
  children: React.ReactNode;
};

export default async function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const currentUser = await getCurrentUserOrRedirect();

  return (
    <div>
      <AppHeader userDisplayName={currentUser.name || currentUser.email} />
      {children}
    </div>
  );
}
