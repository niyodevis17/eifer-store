import { Color } from "@/types";
import { fetchApi } from "@/lib/api";

const getColors = async (): Promise<Color[]> => {
  return fetchApi<Color[]>("/colors", []);
};

export default getColors;
