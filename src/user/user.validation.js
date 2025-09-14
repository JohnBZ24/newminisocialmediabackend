import Joi from "joi";
export const signUpUserSchema = Joi.object({
  email: Joi.string().email().required(),
  name: Joi.string().max(20).min(3).required(),
  password: Joi.string()
    .min(8)
    .pattern(/^(?=.*[!@#$%^&*(),.?":{}|<>]).*$/)
    .required()
    .messages({
      "string.min": "Password must be at least 8 characters long",
      "string.pattern.base":
        "Password must contain at least one special character",
    }),
});
export const loginUserSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
});
