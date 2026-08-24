import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type RevenuePoint = {
  label: string;
  revenue: number;
  orders: number;
};

function Charts({
  data,
  pending,
  rangeLabel,
}: {
  data: RevenuePoint[];
  pending: boolean;
  rangeLabel: string;
}) {
  return (
    <div className="w-full rounded-xl border border-surface-200 bg-white p-5 motion-safe:animate-fadeIn motion-safe:[animation-fill-mode:backwards]">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-surface-900">Revenue overview</h3>
        <p className="mt-1 text-xs text-surface-500">Delivered orders · {rangeLabel}</p>
      </div>

      {pending ? (
        <div className="h-[300px] animate-pulse rounded-lg bg-surface-100" />
      ) : data.length === 0 ? (
        <div className="flex h-[300px] items-center justify-center rounded-lg border border-dashed border-surface-200 text-sm text-surface-400">
          No delivered-order revenue for this range.
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="insightsRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: "#64748b" }}
              axisLine={{ stroke: "#e2e8f0" }}
              tickLine={false}
              minTickGap={24}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#64748b" }}
              axisLine={{ stroke: "#e2e8f0" }}
              tickLine={false}
              tickFormatter={(value) => `$${Number(value).toLocaleString()}`}
              width={68}
            />
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <Tooltip
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                fontSize: "13px",
              }}
              formatter={(value: number, name: string) => [
                name === "revenue" ? `$${Number(value).toLocaleString()}` : value,
                name === "revenue" ? "Revenue" : "Orders",
              ]}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#3b82f6"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#insightsRevenue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default Charts;
