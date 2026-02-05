"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkRole = void 0;
const checkRole = (...allowedRoles) => {
    return (req, res, next) => {
        const User = req.User;
        if (!User || !allowedRoles.includes(User.role)) {
            return res
                .status(403)
                .json({ message: "Access denied. Insufficient role." });
        }
        next();
    };
};
exports.checkRole = checkRole;
//# sourceMappingURL=RoleMiddleWare.js.map