import { prisma } from "@/lib/db";
import { DashboardCharts } from "@/components/admin/dashboard-charts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Package, ShoppingCart, Eye } from "lucide-react";

async function getStats() {
  const [productCount, orderCount, revenueResult, viewCount] =
    await Promise.all([
      prisma.product.count({ where: { status: "published" } }),
      prisma.order.count({ where: { status: "completed" } }),
      prisma.order.aggregate({
        where: { status: "completed" },
        _sum: { amount: true },
      }),
      prisma.pageView.count(),
    ]);

  return {
    products: productCount,
    orders: orderCount,
    revenue: Number(revenueResult._sum.amount || 0),
    views: viewCount,
  };
}

async function getRecentOrders() {
  return prisma.order.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    include: { product: { select: { title: true } } },
  });
}

async function getRevenueByDay() {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const orders = await prisma.order.findMany({
    where: {
      status: "completed",
      createdAt: { gte: thirtyDaysAgo },
    },
    select: { amount: true, createdAt: true },
    orderBy: { createdAt: "asc" },
  });

  const dailyRevenue: Record<string, number> = {};
  orders.forEach((order) => {
    const day = order.createdAt.toISOString().split("T")[0];
    dailyRevenue[day] = (dailyRevenue[day] || 0) + Number(order.amount);
  });

  return Object.entries(dailyRevenue).map(([date, revenue]) => ({
    date,
    revenue,
  }));
}

async function getViewsByDay() {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const views = await prisma.pageView.findMany({
    where: { createdAt: { gte: sevenDaysAgo } },
    select: { createdAt: true },
  });

  const dailyViews: Record<string, number> = {};
  views.forEach((view) => {
    const day = view.createdAt.toISOString().split("T")[0];
    dailyViews[day] = (dailyViews[day] || 0) + 1;
  });

  return Object.entries(dailyViews).map(([date, views]) => ({
    date,
    views,
  }));
}

export default async function AdminDashboard() {
  const [stats, recentOrders, revenueData, viewsData] = await Promise.all([
    getStats(),
    getRecentOrders(),
    getRevenueByDay(),
    getViewsByDay(),
  ]);

  const statCards = [
    {
      title: "Total Revenue",
      value: `$${stats.revenue.toFixed(2)}`,
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      title: "Orders",
      value: stats.orders.toString(),
      icon: ShoppingCart,
      color: "text-blue-600",
    },
    {
      title: "Products",
      value: stats.products.toString(),
      icon: Package,
      color: "text-purple-600",
    },
    {
      title: "Page Views",
      value: stats.views.toString(),
      icon: Eye,
      color: "text-orange-600",
    },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <DashboardCharts revenueData={revenueData} viewsData={viewsData} />

      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          {recentOrders.length === 0 ? (
            <p className="text-gray-500 text-sm">No orders yet.</p>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between py-2 border-b last:border-0"
                >
                  <div>
                    <p className="font-medium">{order.product.title}</p>
                    <p className="text-sm text-gray-500">
                      {order.customerEmail}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">
                      ${Number(order.amount).toFixed(2)}
                    </p>
                    <p className="text-xs text-gray-500">
                      {order.createdAt.toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
