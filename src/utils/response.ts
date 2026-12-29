import { Response } from "express";
import { ApiResponse } from "../types/api";

export function success<T>(
  res: Response,
  data: T,
  options: {
    message?: string;
    total?: number;
    page?: number;
    limit?: number;
  } = {}
) {
  const response: ApiResponse<T> = {
    status: true,
    message: options.message || "Success",
    ...(options.total !== undefined && { total: options.total }),
    ...(options.page !== undefined && { page: options.page }),
    ...(options.limit !== undefined && { limit: options.limit }),
    data
  };

  return res.status(200).json(response);
}

export function error(
  res: Response,
  message: string,
  statusCode = 500,
  details?: string
) {
  return res.status(statusCode).json({
    status: false,
    message,
    ...(details && { error: details })
  });
}
