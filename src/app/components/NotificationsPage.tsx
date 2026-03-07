import { useStore } from "../../data/store";
import { markNotificationRead } from "../../data/store";
import { Bell, Package, MessageSquare, Star, Settings } from "lucide-react";

const TYPE_ICONS = {
  booking: Package,
  message: MessageSquare,
  review: Star,
  system: Settings,
};

const TYPE_COLORS: Record<string, string> = {
  booking: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  message: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
  review: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
  system: "bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400",
};

export function NotificationsPage() {
  const { notifications } = useStore();

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="max-w-[720px] mx-auto px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-[1.5rem] font-bold text-foreground">Notifications</h1>
            {unreadCount > 0 && (
              <p className="text-sm text-muted-foreground">{unreadCount} unread</p>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              onClick={() => notifications.filter((n) => !n.read).forEach((n) => markNotificationRead(n.id))}
              className="text-sm text-primary hover:underline font-medium"
            >
              Mark all read
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="text-center py-24">
            <Bell size={48} className="mx-auto text-muted-foreground/30 mb-4" />
            <h2 className="text-lg font-semibold text-foreground mb-2">No notifications</h2>
            <p className="text-muted-foreground text-sm">You're all caught up! Notifications about bookings, messages, and reviews will appear here.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {[...notifications].reverse().map((n) => {
              const Icon = TYPE_ICONS[n.type] ?? Bell;
              return (
                <button
                  key={n.id}
                  onClick={() => markNotificationRead(n.id)}
                  className={`w-full text-left flex items-start gap-4 p-4 rounded-2xl border transition-colors ${
                    n.read ? "border-border bg-card hover:bg-accent" : "border-primary/20 bg-primary/5 hover:bg-primary/10"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${TYPE_COLORS[n.type]}`}>
                    <Icon size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3">
                      <span className={`text-[14px] font-semibold ${n.read ? "text-foreground" : "text-foreground"}`}>{n.title}</span>
                      <span className="text-[11px] text-muted-foreground shrink-0">{n.time}</span>
                    </div>
                    <p className="text-[13px] text-muted-foreground mt-0.5">{n.body}</p>
                  </div>
                  {!n.read && <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
