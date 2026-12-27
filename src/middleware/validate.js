export function validate(mode = "create") {
  return (req, res, next) => {
    const model = req.app.locals.taskModel;
    const errors = model.validate(req.body, mode);
    if (errors.length > 0) {
      return res.status(400).json({
        error: {
          status: 400,
          message: "Validation failed",
          details: errors
        }
      });
    }
    next();
  };
}
