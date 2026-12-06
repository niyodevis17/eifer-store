export async function fetchApi<T>(path: string, fallback: T): Promise<T> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

  if (!baseUrl) {
    return fallback;
  }

  try {
    const response = await fetch(`${baseUrl}${path}`, {
      next: { revalidate: 0 },
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      console.error(`API request failed: ${response.status} ${path}`);
      return fallback;
    }

    const contentType = response.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      console.error(`API returned a non-JSON response: ${path}`);
      return fallback;
    }

    return await response.json() as T;
  } catch (error) {
    console.error(`Unable to reach API: ${path}`, error);
    return fallback;
  }
}
