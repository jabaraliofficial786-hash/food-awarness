// Small red unread counter, e.g. "Dashboard (3)"
const NotificationBadge = ({ count }) =>
  count > 0 ? (
    <span className="ml-1 inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1 rounded-full bg-red-500 text-white text-xs font-semibold">
      {count > 99 ? "99+" : count}
    </span>
  ) : null;

export default NotificationBadge;
