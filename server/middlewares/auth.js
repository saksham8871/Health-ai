import { auth } from "../lib/auth.js"; 
import { asyncHandler } from "../utils/asyncHandler.js";

export const protect = asyncHandler(async (req, res, next) => {
    const session = await auth.api.getSession({
        headers: req.headers
    });

    if (!session) {
        res.status(401);
        throw new Error("Not authorized, please login");
    }

    req.user = session.user;
    next();
});