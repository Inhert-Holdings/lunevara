import { prisma } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnalyticsCharts } from "@/components/admin/analytics-charts";

async function getAnalyticsData() {
  const now = new Date();
  const thirtyDaysAgo = new Date(now);
  thirtyDaysAgo.setDate(now.getDate() - 30);
  const sevenDaysAgo = new Date(now);
  sevenDaysAgo.setDate(now.getDate() - 7);

  const [totalViews, weekViews, topPages, referrers, viewsByDay] =
    await Promise.all([
      prisma.pageView.count({
        where: { createdAt: { gte: thirtyDaysAgo } },
      }),
      prisma.pageView.count({
        where: { createdAt: { gte: sevenDaysAgo } },
      }),
      prisma.pageView.groupBy({
        by: ["page"],
        where: { createdAt: { gte: thirtyDaysAgo } },
        _count: true,
        orderBy: { _count: { page: "desc" } },
        take: 10,
      }),
      prisma.pageView.groupBy({
        by: ["referrer"],
        where: {
          createdAt: { gte: thirtyDaysAgo },
          referrer: { not: null },
        },
        _count: true,
        orderBy: { _count: { referrer: "desc" } },
        take: 10,
      }),
      prisma.pageView.findMany({
        where: { createdAt: { gte: thirtyDaysAgo } },
        select: { createdAt: true },
      }),
    ]);

  // Group views by day
  const dailyViews: Record<string, number> = {};
  viewsByDay.forEach((v) => {
    const day = v.createdAt.toISOString().split("T")[0];
    dailyViews[day] = (dailyViews[day] || 0) + 1;
  });

  const chartData = Object.entries(dailyViews)
    .map(([date, views]) => ({ date, views }))
    .sort((a, b) => a.date.localeCompare(b.date));

  // Unique visitors (approximate by ipHash)
  const uniqueVisitors = await prisma.pageView.groupBy({
    by: ["ipHash"],
    where: {
      createdAt: { gte: thirtyDaysAgo },
      ipHash: { not: null },
    },
  });

  return {
    totalViews,
    weekViews,
    uniqueVisitors: uniqueVisitors.length,
    topPages: topPages.map((p) => ({ page: p.page, count: p._count })),
    referrers: referrers.map((r) => ({
      referrer: r.referrer || "Direct",
      count: r._count,
    })),
    chartData,
  };
}

export default async function AnalyticsPage() {
  const data = await getAnalyticsData();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">
              Page Views (30d)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{data.totalViews}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">
              Page Views (7d)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{data.weekViews}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">
              Unique Visitors (30d)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{data.uniqueVisitors}</p>
          </CardContent>
        </Card>
      </div>

      <AnalyticsCharts chartData={data.chartData} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Top Pages</CardTitle>
          </CardHeader>
          <CardContent>
            {data.topPages.length === 0 ? (
              <p className="text-sm text-gray-500">No data yet.</p>
            ) : (
              <div className="space-y-2">
                {data.topPages.map((p, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="truncate">{p.page}</span>
                    <span className="font-medium">{p.count}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Referrers</CardTitle>
          </CardHeader>
          <CardContent>
            {data.referrers.length === 0 ? (
              <p className="text-sm text-gray-500">No data yet.</p>
            ) : (
              <div className="space-y-2">
                {data.referrers.map((r, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="truncate">{r.referrer}</span>
                    <span className="font-medium">{r.count}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
