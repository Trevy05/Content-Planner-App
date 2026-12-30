"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type StatusChartData = {
  name: string;
  count: number;
};

type StatusChartProps = {
  data: StatusChartData[];
};

export default function StatusChart({ data }: StatusChartProps) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm text-blue-900">
      <h2 className="text-lg font-semibold">Status Breakdown</h2>
      <p className="mt-1 text-sm text-gray-500">
        Ideas grouped by current status.
      </p>

      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
