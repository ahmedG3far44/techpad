import { useEffect, useState } from "react";
import SEO from "../../components/SEO";
import Charts from "./Charts";
import StatusOrders from "./StatusOrders";
import SalesInsights from "./SalesInsights";
import TopRatedCustomers from "./TopRatedCustomers";
import useAuth from "../../context/auth/AuthContext";
import { TopCustomer } from "../../utils/types";

const BASE_URL = import.meta.env.VITE_BASE_URL as string;

export type InsightDuration =
  | "today"
  | "yesterday"
  | "last-2-weeks"
  | "this-month"
  | "last-month"
  | "last-6-months"
  | "last-year";

export interface SalesInsightsType {
  totalSales: number;
  totalOrders: number;
  mostSpent: number;
  activeCustomers: number;
}

export interface InsightsData extends SalesInsightsType {
  rangeLabel: string;
  statusCounts: {
    pending: number;
    shipped: number;
    delivered: number;
    totalOrders: number;
  };
  revenueSeries: { label: string; revenue: number; orders: number }[];
  topCustomers: TopCustomer[];
}

const durationOptions: { value: InsightDuration; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "last-2-weeks", label: "Last 2 weeks" },
  { value: "this-month", label: "This month" },
  { value: "last-month", label: "Last month" },
  { value: "last-6-months", label: "Last 6 months" },
  { value: "last-year", label: "Last year" },
];

const emptyInsights: InsightsData = {
  rangeLabel: "Today",
  totalSales: 0,
  totalOrders: 0,
  mostSpent: 0,
  activeCustomers: 0,
  statusCounts: { pending: 0, shipped: 0, delivered: 0, totalOrders: 0 },
  revenueSeries: [],
  topCustomers: [],
};

function Insights() {
  const { token } = useAuth();
  const [duration, setDuration] = useState<InsightDuration>("today");
  const [insights, setInsights] = useState<InsightsData>(emptyInsights);
  const [pending, setPending] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;

    let cancelled = false;
    const loadInsights = async () => {
      try {
        setPending(true);
        setError("");
        const response = await fetch(`${BASE_URL}/admin/insights/${duration}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(typeof data === "string" ? data : "Failed to load insights");
        }
        if (!cancelled) setInsights(data);
      } catch (requestError) {
        if (!cancelled) {
          setError(requestError instanceof Error ? requestError.message : "Failed to load insights");
          setInsights(emptyInsights);
        }
      } finally {
        if (!cancelled) setPending(false);
      }
    };

    void loadInsights();
    return () => {
      cancelled = true;
    };
  }, [duration, token]);

  return (
    <div className="w-full">
      <SEO title="Insights" description="View sales and performance insights." />
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-surface-900">
          Dashboard Insights
        </h1>
        <label className="flex items-center gap-2 text-sm font-medium text-surface-700">
          <span className="sr-only">Insight date range</span>
          <select
            value={duration}
            onChange={(event) => setDuration(event.target.value as InsightDuration)}
            className="min-h-11 px-3 rounded-lg border border-surface-300 bg-white text-sm text-surface-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {durationOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>
      </div>

      {error && (
        <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      <SalesInsights insights={insights} pending={pending} />
      <StatusOrders statusCounts={insights.statusCounts} pending={pending} rangeLabel={insights.rangeLabel} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="p-4 sm:p-6 border border-surface-200 bg-white rounded-xl">
          <Charts data={insights.revenueSeries} pending={pending} rangeLabel={insights.rangeLabel} />
        </div>
        <div className="p-4 sm:p-6 border border-surface-200 bg-white rounded-xl">
          <TopRatedCustomers customers={insights.topCustomers} pending={pending} rangeLabel={insights.rangeLabel} />
        </div>
      </div>
    </div>
  );
}

export default Insights;
