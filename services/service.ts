type RequestOptions = Omit<RequestInit, "body" | "method"> & {
  params?: Record<string, string | number | boolean | undefined>;
  next?: NextFetchRequestConfig;
};

type BodyRequestOptions<TBody> = RequestOptions & {
  body?: TBody;
};

function buildUrl(url: string, params?: RequestOptions["params"]) {
  if (!params) return url;

  const target = url.startsWith("http") ? new URL(url) : new URL(url, "http://local.request");
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) target.searchParams.set(key, String(value));
  });

  return url.startsWith("http") ? target.toString() : `${target.pathname}${target.search}`;
}

async function parseResponse<TResponse>(response: Response) {
  const contentType = response.headers.get("content-type");
  const payload = contentType?.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message =
      typeof payload === "object" && payload && "message" in payload
        ? String(payload.message)
        : "Request failed";
    throw new Error(message);
  }

  return payload as TResponse;
}

async function request<TResponse, TBody = unknown>(
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
  url: string,
  options: BodyRequestOptions<TBody> = {},
) {
  const { body, headers, params, ...init } = options;
  const hasBody = body !== undefined;

  const response = await fetch(buildUrl(url, params), {
    ...init,
    method,
    headers: {
      ...(hasBody ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
    body: hasBody ? JSON.stringify(body) : undefined,
  });

  return parseResponse<TResponse>(response);
}

export const service = {
  get: <TResponse>(url: string, options?: RequestOptions) =>
    request<TResponse>("GET", url, options),
  post: <TResponse, TBody = unknown>(url: string, body?: TBody, options?: RequestOptions) =>
    request<TResponse, TBody>("POST", url, { ...options, body }),
  put: <TResponse, TBody = unknown>(url: string, body?: TBody, options?: RequestOptions) =>
    request<TResponse, TBody>("PUT", url, { ...options, body }),
  patch: <TResponse, TBody = unknown>(url: string, body?: TBody, options?: RequestOptions) =>
    request<TResponse, TBody>("PATCH", url, { ...options, body }),
  delete: <TResponse>(url: string, options?: RequestOptions) =>
    request<TResponse>("DELETE", url, options),
};

