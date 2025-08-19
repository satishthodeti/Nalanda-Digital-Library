import Joi from 'joi';
import { ApiError } from './error.js';

export function validateBody(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) return next(new ApiError(400, 'Validation error', error.details));
    req.body = value;
    next();
  };
}

export const schemas = {
  register: Joi.object({
    name: Joi.string().min(2).max(100).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).max(128).required(),
    role: Joi.string().valid('admin', 'member').optional(),
  }),
  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),
  bookCreate: Joi.object({
    title: Joi.string().required(),
    author: Joi.string().required(),
    ISBN: Joi.string().required(),
    publicationDate: Joi.date().optional(),
    genre: Joi.string().optional(),
    numberOfCopies: Joi.number().integer().min(0).required(),
  }),
  bookUpdate: Joi.object({
    title: Joi.string().optional(),
    author: Joi.string().optional(),
    ISBN: Joi.string().optional(),
    publicationDate: Joi.date().optional(),
    genre: Joi.string().optional(),
    numberOfCopies: Joi.number().integer().min(0).optional(),
  }),
};


