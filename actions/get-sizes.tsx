import { Size } from "@/types";
import { fetchApi } from "@/lib/api";

const getSizes = async (): Promise<Size[]> => {
  return fetchApi<Size[]>("/sizes", []);
};

export default getSizes;
