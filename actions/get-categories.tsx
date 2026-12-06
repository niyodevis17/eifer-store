import { Category } from "@/types";
import { fetchApi } from "@/lib/api";

const getCategories = async (): Promise<Category[]> => {
  return fetchApi<Category[]>("/categories", []);
};

export default getCategories;

