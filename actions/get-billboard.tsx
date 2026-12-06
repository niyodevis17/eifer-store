import { Billboard } from "@/types";
import { fetchApi } from "@/lib/api";

const getBillboard = async (id: string): Promise<Billboard | null> => {
  return fetchApi<Billboard | null>(`/billboards/${id}`, null);
};

export default getBillboard;
