const Joi = require("joi");

exports.createTaskSchema = Joi.object({
  title: Joi.string().min(3).required(),
  description: Joi.string().allow(""),
  status: Joi.string().valid("todo", "in-progress", "done"),
  assignedTo: Joi.string()
});


exports.validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      message: error.details[0].message
    });
  }

  next();
};