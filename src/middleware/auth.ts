import { Request, Response, NextFunction } from 'express';
import { AppError } from './errorHandler';
import config from '../config/env';

export const authenticateCrawler = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const apiKey = req.headers['x-api-key'];

  if (!apiKey || apiKey !== config.apiKeyCrawler) {
    throw new AppError('Unauthorized: Invalid API key', 401);
  }

  next();
};
