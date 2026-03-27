"use client";

import { useState } from "react";
import {
  MessageSquare,
  Clock,
  CheckCircle2,
  Reply,
  Trash2,
  ChevronDown,
  ChevronUp,
  Filter,
} from "lucide-react";

type Feedback = {
  id: string;
  name: string;
  email: string;
  type: string;
  message: string;
  page: string | null;
  status: string;
  reply: string | null;
  repliedAt: string | null;
  createdAt: string;
};

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  new: { label: "New", color: "text-amber-400", bg: "bg-amber-400/10 border-amber-400/20" },
  in_progress: { label: "In Progress", color: "text-blue-400", bg: "bg-blue-400/10 border-blue-400/20" },
  replied: { label: "Replied", color: "text-violet-400", bg: "bg-violet-400/10 border-violet-400/20" },
  resolved: { label: "Resolved", color: "text-emerald-400", bg: "bg-emerald-400/10 border-emerald-400/20" },
};

const TYPE_LABELS: Record<string, string> = {
  general: "General",
  bug: "Bug Report",
  feature: "Feature Request",
  complaint: "Complaint",
  praise: "Praise",
  question: "Question",
};

export function FeedbackManager({ initialFeedback }: { initialFeedback: Feedback[] }) {
  const [items, setItems] = useState(initialFeedback);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [sending, setSending] = useState(false);
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? items : items.filter((f) => f.status === filter);

  async function handleReply(id: string) {
    if (!replyText.trim()) return;
    setSending(true);
    try {
      const res = await fetch(`/api/feedback/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reply: replyText }),
      });
      if (res.ok) {
        const updated = await res.json();
        setItems((prev) => prev.map((f) => (f.id === id ? { ...f, ...updated } : f)));
        setReplyText("");
        setExpanded(null);
      }
    } finally {
      setSending(false);
    }
  }

  async function handleStatusChange(id: string, status: string) {
    const res = await fetch(`/api/feedback/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setItems((prev) => prev.map((f) => (f.id === id ? { ...f, status } : f)));
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this feedback?")) return;
    const res = await fetch(`/api/feedback/${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((f) => f.id !== id));
    }
  }

  return (
    <div className="space-y-4">
      {/* Filter */}
      <div className="flex items-center gap-2">
        <Filter className="h-4 w-4 text-zinc-600" />
        {["all", "new", "in_progress", "replied", "resolved"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
              filter === f
                ? "bg-violet-500/10 border-violet-500/20 text-violet-300"
                : "bg-white/[0.02] border-white/[0.06] text-zinc-500 hover:text-zinc-300"
            }`}
          >
            {f === "all" ? "All" : (STATUS_CONFIG[f]?.label || f)}
          </button>
        ))}
      </div>

      {/* Feedback list */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-zinc-600">
          <MessageSquare className="h-8 w-8 mx-auto mb-3 opacity-40" />
          <p className="text-sm">No feedback yet</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((item) => {
            const isOpen = expanded === item.id;
            const statusConfig = STATUS_CONFIG[item.status] || STATUS_CONFIG.new;

            return (
              <div
                key={item.id}
                className="bg-white/[0.02] border border-white/[0.04] rounded-xl overflow-hidden"
              >
                {/* Header row */}
                <button
                  onClick={() => { setExpanded(isOpen ? null : item.id); setReplyText(item.reply || ""); }}
                  className="w-full px-5 py-4 flex items-center gap-4 text-left hover:bg-white/[0.01] transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-sm font-medium text-white truncate">
                        {item.name}
                      </span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border ${statusConfig.bg} ${statusConfig.color}`}>
                        {statusConfig.label}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-zinc-500">
                        {TYPE_LABELS[item.type] || item.type}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 truncate">{item.message}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-zinc-600 font-mono whitespace-nowrap">
                      #{item.id.slice(-8).toUpperCase()}
                    </span>
                    <span className="text-[10px] text-zinc-600 whitespace-nowrap">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-zinc-600" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-zinc-600" />
                    )}
                  </div>
                </button>

                {/* Expanded detail */}
                {isOpen && (
                  <div className="px-5 pb-5 border-t border-white/[0.04] pt-4 space-y-4">
                    {/* Info grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                      <div>
                        <span className="text-zinc-600 block mb-1">Email</span>
                        <a href={`mailto:${item.email}`} className="text-violet-400 hover:underline">{item.email}</a>
                      </div>
                      <div>
                        <span className="text-zinc-600 block mb-1">Category</span>
                        <span className="text-zinc-300 capitalize">{TYPE_LABELS[item.type] || item.type}</span>
                      </div>
                      <div>
                        <span className="text-zinc-600 block mb-1">Page</span>
                        <span className="text-zinc-300">{item.page || "—"}</span>
                      </div>
                      <div>
                        <span className="text-zinc-600 block mb-1">Submitted</span>
                        <span className="text-zinc-300">{new Date(item.createdAt).toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-zinc-600 block mb-2">Message</span>
                      <div className="bg-white/[0.03] border border-white/[0.06] rounded-lg p-4 text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap">
                        {item.message}
                      </div>
                    </div>

                    {/* Previous reply */}
                    {item.reply && (
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-zinc-600 block mb-2">
                          Your Reply · {item.repliedAt ? new Date(item.repliedAt).toLocaleString() : ""}
                        </span>
                        <div className="border-l-2 border-violet-500/30 pl-4 text-sm text-zinc-400 leading-relaxed whitespace-pre-wrap">
                          {item.reply}
                        </div>
                      </div>
                    )}

                    {/* Reply form */}
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-zinc-600 block mb-2">
                        {item.reply ? "Update Reply" : "Reply"}
                      </span>
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Type your reply... The customer will receive this via email."
                        rows={3}
                        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg p-3 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-violet-500/30 focus:outline-none resize-none"
                      />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => handleReply(item.id)}
                        disabled={sending || !replyText.trim()}
                        className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-violet-600 text-white hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <Reply className="h-3.5 w-3.5" />
                        {sending ? "Sending..." : "Send Reply"}
                      </button>

                      <select
                        value={item.status}
                        onChange={(e) => handleStatusChange(item.id, e.target.value)}
                        className="text-xs bg-white/[0.03] border border-white/[0.08] rounded-lg px-3 py-2 text-zinc-300 focus:outline-none focus:border-violet-500/30"
                      >
                        <option value="new">New</option>
                        <option value="in_progress">In Progress</option>
                        <option value="replied">Replied</option>
                        <option value="resolved">Resolved</option>
                      </select>

                      <div className="flex-1" />

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="flex items-center gap-1.5 px-3 py-2 text-xs text-zinc-600 hover:text-red-400 rounded-lg transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
