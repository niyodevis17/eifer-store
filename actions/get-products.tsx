import { Product } from "@/types";
import qs from "query-string";
import { fetchApi } from "@/lib/api";

interface Query {
  categoryId?: string;
  colorId?: string;
  sizeId?: string;
  isFeatured?: boolean;
}

const getProducts = async (query: Query): Promise<Product[]> => {
  const path = qs.stringifyUrl({
    url: "/products",
    query: { 
      colorId: query.colorId,
      sizeId: query.sizeId,
      categoryId: query.categoryId,
      isFeatured: query.isFeatured,
    },
  });

  return fetchApi<Product[]>(path, []);
};

export default getProducts;
