import { OrderItemProps } from "../utils/types";

function OrderItems({ items }: { items: OrderItemProps[] }) {
  return (
    <>
      {items.length > 0 ? (
        <div className="flex flex-col gap-3 border-l-4 border-l-zinc-300 pl-3 sm:ml-8 sm:border-l-8 sm:pl-4">
          {items.map((item) => {
            return (
              <div
                className="flex w-full min-w-0 items-center gap-3 sm:gap-4"
                key={item._id}
              >
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-surface-100">
                  <img
                    className="w-full h-full object-cover"
                    src={item?.productThumbnail || item?.productImages || "/placeholder.png"}
                    alt={item?.productTitle}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="line-clamp-2 break-words text-sm font-semibold leading-5 text-surface-800">
                    {item.productTitle}
                  </h3>
                  <p className="mt-1 text-xs text-surface-500">Quantity: {item.quantity}</p>
                </div>
                <span className="shrink-0 text-right text-sm font-semibold text-surface-800">
                  {item.productPrice}
                  <span className="ml-1 text-[10px] font-bold text-surface-600">
                    EGP
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <p>there is no items info provided!!</p>
      )}
    </>
  );
}

export default OrderItems;
