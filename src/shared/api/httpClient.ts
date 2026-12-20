export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function httpRequest<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });

  const payload = await response.json();
  if (!response.ok || payload.success === false) {
    throw new ApiError(payload.error || `Request failed (${response.status})`, response.status);
  }

  return payload as T;
}
