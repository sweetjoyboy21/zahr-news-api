import { Response } from "express";

export function success<T>(
  res: Response,
  data: T,
  options: {
    message?: string;
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
  } = {}
) {
  return res.status(200).json({
    status: true,
    message: options.message || "Success",
    ...(options.total !== undefined && { total: options.total }),
    ...(options.page !== undefined && { page: options.page }),
    ...(options.limit !== undefined && { limit: options.limit }),
    ...(options.totalPages !== undefined && {
      totalPages: options.totalPages
    }),
    data
  });
}

export function failure(
  res: Response,
  message: string,
  statusCode = 500
) {
  return res.status(statusCode).json({
    status: false,
    message
  });
}
