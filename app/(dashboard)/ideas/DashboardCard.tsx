type DashboardCardProps = {
  label: string;
  value: number;
};

export default function DashboardCard({ label, value }: DashboardCardProps) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm text-blue-900">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-2 text-3xl font-bold">{value}</p>
    </div>
  );
}
