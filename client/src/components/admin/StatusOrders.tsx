import { LuTimer } from "react-icons/lu";
import { HiOutlineCash } from "react-icons/hi";
import { HiOutlineTruck } from "react-icons/hi2";
import { MdDoneAll } from "react-icons/md";
import { InsightsCardSkeleton } from "./SalesInsights";

import InsightsCard from "./InsightsCard";

function StatusOrders({
  statusCounts: statusOrders,
  pending,
  rangeLabel,
}: {
  statusCounts: { pending: number; shipped: number; delivered: number; totalOrders: number };
  pending: boolean;
  rangeLabel: string;
}) {

  const ordersInfo = [
    {
      id: "0",
      name: "Pending Orders",
      icon: <LuTimer color="#f59e0b" size={22} />,
      money: statusOrders.pending,
      prefix: statusOrders.pending <= 1 ? "order" : "orders",
    },
    {
      id: "1",
      name: "Shipped Orders",
      icon: <HiOutlineTruck color="#2563eb" size={22} />,
      money: statusOrders.shipped,
      prefix: statusOrders.shipped <= 1 ? "order" : "orders",
    },
    {
      id: "2",
      name: "Delivered Orders",
      icon: <MdDoneAll color="#059669" size={22} />,
      money: statusOrders.delivered,
      prefix: statusOrders.delivered <= 1 ? "order" : "orders",
    },
    {
      id: "3",
      name: "Total Orders",
      icon: <HiOutlineCash color="#64748b" size={22} />,
      money: statusOrders.totalOrders,
      prefix: statusOrders.totalOrders <= 1 ? "order" : "orders",
    },
  ];

  return (
    <div className="flex flex-wrap gap-4 mb-6">
      {ordersInfo.map((card) => (
        <div key={card.id} className="flex-1 min-w-[200px]">
          {pending ? (
            <InsightsCardSkeleton />
          ) : (
            <InsightsCard
              name={card.name}
              icon={card.icon}
              money={card.money}
              info={`${rangeLabel}`}
              prefix={card.prefix}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default StatusOrders;
