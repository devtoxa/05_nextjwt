import { redirect } from "next/navigation"
import { fetchWithAuth } from "../lib/api"

export default async function DashboardPage() {
    const res = await fetchWithAuth('api/auth/me')

    // token (x), 만료된 경우 로그인 페이지로 이동
    if (!res.ok) {
        redirect('/login')
    }
    return (
        <div className="max-w-md mx-auto mt-20 p-6 border rounded-lg">
            <h1 className="text-xl font-bold mb-4">마이페이지</h1>
            <p>

            </p>
            <form>
                <button type="submit" className="bg-red-500 text-white px-4 py-2 rounded">
                    logout
                </button>
            </form>
        </div>
    )
}