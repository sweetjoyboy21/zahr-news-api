export interface ApiResponse<T> {
  status: boolean;
  message: string;
  total?: number;
  page?: number;
  limit?: number;
  data: T;
}
