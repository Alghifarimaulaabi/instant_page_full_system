export async function fetcher<T = unknown>(url: string): Promise<T> {
  const res = await fetch(url);
  const data = await res.json();

  if (!res.ok || data.success === false) {
    const errorMsg = data?.error?.message || "Terjadi kesalahan saat memuat data";
    const error = new Error(errorMsg) as Error & { status?: number; info?: unknown };
    error.status = res.status;
    error.info = data;
    throw error;
  }

  return data.data !== undefined ? data.data : data;
}
