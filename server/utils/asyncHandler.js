export const asyncHandler = (fn) => async (req, res, next) => {
  try {
    return await fn(req, res, next);
  } catch (error) {
    console.log("err", error);
    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        message: error.message || "Internal server error",
      });
    }
  }
};
