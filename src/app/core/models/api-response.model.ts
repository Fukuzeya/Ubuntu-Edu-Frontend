export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  status: number;
  message: string;
  error: any;
}

export interface ValidationError {
  field: string;
  message: string;
}