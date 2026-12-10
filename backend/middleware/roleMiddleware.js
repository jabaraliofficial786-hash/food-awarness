// Usage: roleMiddleware("admin") or roleMiddleware("admin", "adviser")
const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "403 Unauthorized: insufficient role" });
    }
    next();
  };
};

module.exports = roleMiddleware;
