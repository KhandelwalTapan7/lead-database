import { ZodError } from "zod";

export const withValidation = (schema) => (req, res, next) => {
  try {
    const parsed = schema.parse({
      body: req.body,
      params: req.params,
      query: req.query
    });
    req.valid = parsed;
    next();
  } catch (err) {
    if (err instanceof ZodError) {
      return res.status(400).json({ error: "ValidationError", details: err.flatten() });
    }
    next(err);
  }
};
