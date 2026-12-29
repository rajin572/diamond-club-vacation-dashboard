export interface IMeta {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
}

export interface IItemResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}

export type IListResponse<T> = IItemResponse<{ data: T[]; meta: IMeta }>;

/** The website's own ids. "guttaway" is spelled this way in its URLs. */
export type PassoverProgramId = "diamond-club-reserve" | "guttaway" | "blue";
