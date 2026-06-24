import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(1, "name cannot be empty"),
  price: z.number().min(0, "price cannot be negative"),
  instock: z.preprocess((val) => {
    if (typeof val === "string") {
      const lower = val.toLowerCase().trim();
      if (lower === "yes" || lower === "true") return true;
      if (lower === "no" || lower === "false") return false;
    }
    return val;
  }, z.boolean({
    required_error: "instock is required",
    invalid_type_error: "instock must be a boolean or 'yes'/'no'"
  })),
});
