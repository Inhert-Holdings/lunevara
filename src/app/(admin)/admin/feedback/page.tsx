import { prisma } from "@/lib/db";
import { FeedbackManager } from "@/components/admin/feedback-manager";

export default async function FeedbackPage() {
  const feedback = await prisma.feedback.findMany({
    orderBy: { createdAt: "desc" },
  });

  const stats = {
    total: feedback.length,
    new: feedback.filter((f) => f.status === "new").length,
    inProgress: feedback.filter((f) => f.status === "in_progress").length,
    replied: feedback.filter((f) => f.status === "replied").length,
    resolved: feedback.filter((f) => f.status === "resolved").length,
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-white">Feedback</h1>
        <p className="text-sm text-zinc-500 mt-1">
          Manage customer feedback and support tickets
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: "Total", value: stats.total, color: "text-zinc-300" },
          { label: "New", value: stats.new, color: "text-amber-400" },
          { label: "In Progress", value: stats.inProgress, color: "text-blue-400" },
          { label: "Replied", value: stats.replied, color: "text-violet-400" },
          { label: "Resolved", value: stats.resolved, color: "text-emerald-400" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white/[0.02] border border-white/[0.04] rounded-xl p-4"
          >
            <p className="text-xs text-zinc-600">{stat.label}</p>
            <p className={`text-2xl font-semibold mt-1 ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <FeedbackManager initialFeedback={JSON.parse(JSON.stringify(feedback))} />
    </div>
  );
}
