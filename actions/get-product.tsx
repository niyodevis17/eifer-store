import { Product } from "@/types";
import { fetchApi } from "@/lib/api";

const getProduct = async (id: string): Promise<Product | null> => {
  return fetchApi<Product | null>(`/products/${id}`, null);
};

export default getProduct;
