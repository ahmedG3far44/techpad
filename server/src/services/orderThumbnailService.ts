import productModel from "../models/product";

interface OrderItemWithImages {
  productTitle: string;
  productImages?: string;
  productThumbnail?: string;
  toObject?: () => Record<string, unknown>;
}

interface OrderWithItems {
  orderItems: OrderItemWithImages[];
  toObject?: () => Record<string, unknown>;
}

/**
 * Keeps legacy orders displayable while new orders store productThumbnail.
 * Orders created before the thumbnail field existed are enriched from the
 * matching catalog product without changing their order totals or history.
 */
export const attachOrderThumbnails = async <T extends OrderWithItems>(orders: T[]) => {
  const titles = Array.from(
    new Set(
      orders.flatMap((order) =>
        order.orderItems
          .filter((item) => !item.productThumbnail)
          .map((item) => item.productTitle),
      ),
    ),
  );

  if (titles.length === 0) return orders;

  const products = await productModel
    .find({ title: { $in: titles } })
    .select("title thumbnail images")
    .lean();
  const thumbnails = new Map(
    products.map((product) => [
      product.title,
      product.thumbnail || product.images?.[0] || "",
    ]),
  );

  return orders.map((order) => {
    const plainOrder = order.toObject ? order.toObject() : order;
    return {
      ...plainOrder,
      orderItems: order.orderItems.map((item) => {
        const plainItem = item.toObject ? item.toObject() : item;

        return {
          ...plainItem,
          productThumbnail:
            item.productThumbnail ||
            thumbnails.get(item.productTitle) ||
            item.productImages ||
            "",
        };
      }),
    };
  });
};
