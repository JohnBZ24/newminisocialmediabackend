import AppError from "../error/appError.js";

/**
 * Validates payload against a Joi schema.
 * @throws {AppError} – 422 if validation fails
 * @returns {object} – sanitised data
 */
export const validator = (schema, payload) => {
  const { error, value } = schema.validate(payload, {
    abortEarly: false, // return every violation
    stripUnknown: true, // drop keys not in the schema
  });

  if (error) {
    // Join all details into one readable string
    const msg = error.details.map((d) => d.message).join(", ");
    throw new AppError(msg, 422);
  }
  return value;
};
//@throws checks if there error in my schema and throws AppError just from devs no func
//@returns if the data is goood return it
/*validor takes 2 params schema and payload it checks the schema using .validate and then deconstrcuted into error and value if no error it error return false and we return value else we send msg error*/
/*error.details return an array of error objects 
.map extract the message from each error object . join(,) return in a single string*/
