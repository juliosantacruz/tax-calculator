export type ApiResult<T> =
  | { success: true; data: T }
  | { success: false; errorCode?: string; message: string }
