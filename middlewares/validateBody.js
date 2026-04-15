exports.validateBody = (req, res, next) => {
  console.log(typeof req.body);
  if (
    req.body === "" ||
    typeof req.body !== "object" ||
    Object.keys(req.body || "").length === 0
  ) {
    res.status(400).json({ success: false, message: "Error in parameter" });
    return;
  }
  next();
};
