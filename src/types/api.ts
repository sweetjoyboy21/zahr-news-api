export interface ApiResponse<T> {
  status: boolean;
  message: string;
  total?: number;
  page?: number;
  limit?: number;
  data: T;
}

export interface ApiError {
  status: false;
  message: string;
  error?: string;
}
