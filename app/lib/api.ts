import { cookies } from "next/headers";

export async function fetchWithAuth(endpoint: string, options: RequestInit = {}) {
    const cookieStore = await cookies();
    const token = cookieStore.get('accessToken')?.value;
    const headers = new Headers(options.headers);
    headers.set("Content-Type", 'application/json');
    if (token) {
        headers.set('Authorization', `Bearer ${token}`)
    }
    return fetch(``, {
        ...options,
        headers,
        cache: 'no-store' //인증 데이터는 캐싱 방지
    })
}   