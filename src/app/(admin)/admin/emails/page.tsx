import Link from "next/link";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Users, FileText } from "lucide-react";

export default async function EmailsPage() {
  const [subscriberCount, templateCount, campaignCount] = await Promise.all([
    prisma.subscriber.count({ where: { status: "active" } }),
    prisma.emailTemplate.count(),
    prisma.emailCampaign.count(),
  ]);

  const cards = [
    {
      title: "Subscribers",
      count: subscriberCount,
      icon: Users,
      href: "/admin/emails/subscribers",
      desc: "Manage your email list",
    },
    {
      title: "Templates",
      count: templateCount,
      icon: FileText,
      href: "/admin/emails/templates",
      desc: "Create reusable email templates",
    },
    {
      title: "Campaigns",
      count: campaignCount,
      icon: Mail,
      href: "/admin/emails/campaigns",
      desc: "Send email campaigns",
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Email Management</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card) => (
          <Link key={card.href} href={card.href}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader className="flex flex-row items-center gap-3">
                <card.icon className="h-6 w-6 text-blue-600" />
                <CardTitle>{card.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold mb-2">{card.count}</p>
                <p className="text-sm text-gray-500">{card.desc}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
