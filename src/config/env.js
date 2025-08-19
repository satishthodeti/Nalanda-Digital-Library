import dotenv from 'dotenv';
import Joi from 'joi';

dotenv.config();

const schema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'test', 'production').default('development'),
  PORT: Joi.number().port().default(4000),
  MONGODB_URI: Joi.string().uri({ scheme: ['mongodb', 'mongodb+srv'] }).required(),
  MONGODB_DB: Joi.string().optional(),
  JWT_SECRET: Joi.string().min(16).required(),
  CORS_ORIGIN: Joi.string().default('*'),
  JWT_ISSUER: Joi.string().default('nalanda.api'),
  JWT_AUDIENCE: Joi.string().default('nalanda.clients'),
}).unknown();

const { value, error } = schema.validate(process.env, { abortEarly: false });
if (error) {
  // eslint-disable-next-line no-console
  console.error('Invalid environment configuration:', error.message);
  process.exit(1);
}

function parseCorsOrigins(valueStr) {
  if (!valueStr || valueStr === '*') return '*';
  return valueStr
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export const env = {
  nodeEnv: value.NODE_ENV,
  PORT: value.PORT,
  MONGODB_URI: value.MONGODB_URI,
  MONGODB_DB: value.MONGODB_DB,
  JWT_SECRET: value.JWT_SECRET,
  CORS_ORIGIN: parseCorsOrigins(value.CORS_ORIGIN),
  JWT_ISSUER: value.JWT_ISSUER,
  JWT_AUDIENCE: value.JWT_AUDIENCE,
};


