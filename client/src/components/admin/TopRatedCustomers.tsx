import { FaCrown } from "react-icons/fa";

import { TopCustomer } from "../../utils/types";
import { handlePrice } from "../../utils/handlers";

function TopRatedCustomers({
  customers,
  pending,
  rangeLabel,
}: {
  customers: TopCustomer[];
  pending: boolean;
  rangeLabel: string;
}) {
  return (
    <div>
      <div className="mb-4">
        <h2 className="flex items-center gap-2 text-base font-semibold text-surface-800">
          <FaCrown className="h-4 w-4 text-accent-500" />
          Top spending customers
        </h2>
        <p className="mt-1 text-xs text-surface-500">Delivered orders · {rangeLabel}</p>
      </div>

      {pending ? (
        <div className="flex flex-col gap-2">
          {[...Array(5)].map((_, i) => (
            <TopCustomerSkeleton key={i} />
          ))}
        </div>
      ) : customers.length === 0 ? (
        <p className="py-8 text-center text-sm text-surface-400">
          No customer spending for this range.
        </p>
      ) : (
        <div className="flex flex-col gap-1.5">
          {customers.map((customer) => (
            <TopCustomerCard key={customer.userId} {...customer} />
          ))}
        </div>
      )}
    </div>
  );
}

export default TopRatedCustomers;

function TopCustomerCard({ email, profile, totalSpent, orderCount }: TopCustomer) {
  return (
    <div className="flex w-full items-center gap-3 rounded-lg border border-surface-200 bg-white p-2.5 motion-safe:transition-all motion-safe:duration-150 hover:border-surface-300 hover:shadow-sm">
      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary-100">
        {profile ? (
          <img src={profile} alt="" className="h-full w-full object-cover" />
        ) : (
          <span className="text-xs font-bold text-primary-700">
            {email ? email.charAt(0).toUpperCase() : "?"}
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm text-surface-700">{email}</p>
      </div>
      <div className="flex flex-shrink-0 items-center gap-4 text-sm">
        <span className="whitespace-nowrap text-surface-400">
          {orderCount} {orderCount <= 1 ? "order" : "orders"}
        </span>
        <span className="whitespace-nowrap font-semibold text-surface-800">
          {handlePrice(totalSpent)}
        </span>
      </div>
    </div>
  );
}

function TopCustomerSkeleton() {
  return (
    <div className="flex w-full items-center gap-3 rounded-lg bg-surface-50 p-2.5 animate-pulse">
      <div className="h-8 w-8 rounded-full bg-surface-200" />
      <div className="h-4 flex-1 rounded bg-surface-200" />
      <div className="h-4 w-28 rounded bg-surface-200" />
    </div>
  );
}
