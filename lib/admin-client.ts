/** Calls an admin API and returns its JSON. Throws an Error with a readable message if anything goes wrong. */
export async function adminFetch<T = Record<string, unknown>>(url: string, method = 'GET', body?: unknown): Promise<T> {
  let res: Response
  try {
    res = await fetch(url, {
      method,
      ...(body === undefined ? {} : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
    })
  } catch {
    throw new Error('Could not reach the server. Check your connection and try again.')
  }
  const data = await res.json().catch(() => null)
  if (!res.ok) throw new Error(data?.error ?? `The server returned an error (${res.status}).`)
  return data as T
}

export function errorText(err: unknown) {
  return err instanceof Error ? err.message : 'Something went wrong.'
}
