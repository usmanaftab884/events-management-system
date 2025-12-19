
export interface Event {
  id: string;
  name: string;
  description: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedResponse {
  data: Event[];
  meta: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}