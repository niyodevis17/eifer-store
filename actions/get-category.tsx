import { Category } from "@/types";
import { fetchApi } from "@/lib/api";

const getCategory = async (id: string): Promise<Category | null> => {
  return fetchApi<Category | null>(`/categories/${id}`, null);
};

export default getCategory;
