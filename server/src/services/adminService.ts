import orderModel from "../models/order";
import userModel from "../models/user";
import { GetAdminInsightsParams, GetOrderByStatus, InsightDuration } from "../utils/types";
import { attachOrderThumbnails } from "./orderThumbnailService";

interface UpdateOrderStatusParams {
  orderId: string;
  newStatus: OrderStatus;
}

export enum OrderStatus {
  PENDING,
  SHIPPED,
  DELIVERED,
}

export const updateOrderStatus = async ({
  orderId,
  newStatus,
}: UpdateOrderStatusParams) => {
  try {
    const order = await orderModel.findByIdAndUpdate(orderId, {
      status: newStatus,
    });

    const updatedOrder = await order?.save();

    return { data: updatedOrder, statusCode: 200 };
  } catch (err: any) {
    return { data: err.message, statusCode: 400 };
  }
};

export const getAllUsers = async () => {
  try {
    const users = await userModel.find({}, { password: 0, addresses: 0 });

    return { data: users, statusCode: 200 };
  } catch (err: any) {
    return { data: err.message, statusCode: 400 };
  }
};

export const getOrdersByStatus = async ({ state }: GetOrderByStatus) => {
  try {
    if (state === "ALL") {
      const orders = await orderModel.find().sort();
      return { data: { orders: await attachOrderThumbnails(orders) }, statusCode: 200 };
    } else {
      const orders = await orderModel
        .find({ status: state.toUpperCase() })
        .sort();
      return { data: { orders: await attachOrderThumbnails(orders) }, statusCode: 200 };
    }
  } catch (err) {
    return { data: err, statusCode: 400 };
  }
};

const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const getInsightRange = (duration: InsightDuration) => {
  const now = new Date();
  const today = startOfDay(now);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  switch (duration) {
    case "today":
      return { start: today, end: tomorrow, label: "Today", groupByMonth: false };
    case "yesterday": {
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      return { start: yesterday, end: today, label: "Yesterday", groupByMonth: false };
    }
    case "last-2-weeks": {
      const start = new Date(today);
      start.setDate(start.getDate() - 13);
      return { start, end: tomorrow, label: "Last 2 weeks", groupByMonth: false };
    }
    case "this-month":
      return {
        start: new Date(now.getFullYear(), now.getMonth(), 1),
        end: new Date(now.getFullYear(), now.getMonth() + 1, 1),
        label: "This month",
        groupByMonth: false,
      };
    case "last-month":
      return {
        start: new Date(now.getFullYear(), now.getMonth() - 1, 1),
        end: new Date(now.getFullYear(), now.getMonth(), 1),
        label: "Last month",
        groupByMonth: false,
      };
    case "last-6-months":
      return {
        start: new Date(now.getFullYear(), now.getMonth() - 5, 1),
        end: new Date(now.getFullYear(), now.getMonth() + 1, 1),
        label: "Last 6 months",
        groupByMonth: true,
      };
    case "last-year":
      return {
        start: new Date(now.getFullYear(), now.getMonth() - 11, 1),
        end: new Date(now.getFullYear(), now.getMonth() + 1, 1),
        label: "Last year",
        groupByMonth: true,
      };
  }
};

export const getAdminInsights = async ({ duration }: GetAdminInsightsParams) => {
  try {
    const range = getInsightRange(duration);
    const dateMatch = { createdAt: { $gte: range.start, $lt: range.end } };
    const deliveredMatch = { ...dateMatch, status: "DELIVERED" };

    const [salesSummary, statusRows, topCustomers, revenueSeries, activeCustomerRows] = await Promise.all([
      orderModel.aggregate([
        { $match: deliveredMatch },
        {
          $group: {
            _id: null,
            totalSales: { $sum: "$totalOrderPrice" },
            totalOrders: { $sum: 1 },
          },
        },
      ]),
      orderModel.aggregate([
        { $match: dateMatch },
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ]),
      orderModel.aggregate([
        { $match: deliveredMatch },
        {
          $group: {
            _id: "$userId",
            totalSpent: { $sum: "$totalOrderPrice" },
            orderCount: { $sum: 1 },
            email: { $first: "$customer.email" },
          },
        },
        { $sort: { totalSpent: -1 } },
        { $limit: 5 },
        {
          $lookup: {
            from: "users",
            localField: "_id",
            foreignField: "_id",
            as: "user",
          },
        },
        { $unwind: { path: "$user", preserveNullAndEmptyArrays: true } },
        {
          $project: {
            _id: 0,
            userId: "$_id",
            email: { $ifNull: ["$user.email", "$email"] },
            profile: "$user.profileImage",
            totalSpent: 1,
            orderCount: 1,
          },
        },
      ]),
      orderModel.aggregate([
        { $match: deliveredMatch },
        {
          $project: {
            bucket: {
              $dateToString: {
                format: range.groupByMonth ? "%Y-%m" : "%Y-%m-%d",
                date: "$createdAt",
              },
            },
            revenue: "$totalOrderPrice",
          },
        },
        {
          $group: {
            _id: "$bucket",
            revenue: { $sum: "$revenue" },
            orders: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
        { $project: { _id: 0, label: "$_id", revenue: 1, orders: 1 } },
      ]),
      orderModel.aggregate([
        { $match: deliveredMatch },
        { $group: { _id: "$userId" } },
        { $count: "count" },
      ]),
    ]);

    const statusCounts = { pending: 0, shipped: 0, delivered: 0, totalOrders: 0 };
    for (const row of statusRows) {
      statusCounts.totalOrders += row.count;
      if (row._id === "PENDING") statusCounts.pending = row.count;
      if (row._id === "SHIPPED") statusCounts.shipped = row.count;
      if (row._id === "DELIVERED") statusCounts.delivered = row.count;
    }

    const summary = salesSummary[0] || { totalSales: 0, totalOrders: 0 };
    return {
      data: {
        rangeLabel: range.label,
        totalSales: summary.totalSales,
        totalOrders: summary.totalOrders,
        mostSpent: topCustomers[0]?.totalSpent || 0,
        activeCustomers: activeCustomerRows[0]?.count || 0,
        statusCounts,
        topCustomers,
        revenueSeries,
      },
      statusCode: 200,
    };
  } catch (error) {
    console.error("Error fetching admin insights:", error);
    return { data: "Failed to fetch admin insights", statusCode: 400 };
  }
};

export const getOrderStatusCounts = async () => {
  try {
    const result = await orderModel.aggregate([
      {
        $match: {
          status: { $in: ["PENDING", "SHIPPED", "DELIVERED"] },
        },
      },
      {
        $group: {
          _id: null,
          pending: {
            $sum: { $cond: [{ $eq: ["$status", "PENDING"] }, 1, 0] },
          },
          shipped: {
            $sum: { $cond: [{ $eq: ["$status", "SHIPPED"] }, 1, 0] },
          },
          delivered: {
            $sum: { $cond: [{ $eq: ["$status", "DELIVERED"] }, 1, 0] },
          },
          totalOrders: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          pending: 1,
          shipped: 1,
          delivered: 1,
          totalOrders: 1,
        },
      },
    ]);

    // Handle case when no orders exist
    const orderStatus =
      result.length > 0
        ? result[0]
        : { pending: 0, shipped: 0, delivered: 0, totalOrders: 0 };

    return { data: orderStatus, statusCode: 200 };
  } catch (error) {
    console.error("Error fetching order status counts:", error);

    return { data: error, statusCode: 400 };
  }
};

export const getSalesInsights = async () => {
  try {

    const orders = await orderModel.aggregate([
      {
        $match: {
          status: { $in: ["DELIVERED"] },
        },
      },
    ]);

    const totalSales = orders.reduce((acc, currentOrder) => {
      return acc + currentOrder.totalOrderPrice;
    }, 0);

    const totalOrders = orders.length;


    const mostSpent = await orderModel.aggregate([
      {
        $match: {
          status: { $in: ["DELIVERED"] },
        },
      },
      {
        $group: {
          _id: null,
          mostSpent: { $max: "$totalOrderPrice" },
        },
      },
    ]);

    const customers = await userModel.aggregate([
      { $count: "activeCustomers" },
    ]);
    const salesInsights = {
      totalSales,
      totalOrders,
      mostSpent: mostSpent[0].mostSpent.toFixed(2),
      activeCustomers: customers[0].activeCustomers,
    };
    return { data: salesInsights, statusCode: 200 };
  } catch (err: any) {
    return { data: err?.message, statusCode: 400 };
  }
};
