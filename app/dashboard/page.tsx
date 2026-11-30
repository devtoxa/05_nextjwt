import { fetchWithAuth } from "@/lib/api"
import { redirect } from "next/navigation"
import { logoutAction } from "../actions/auth";


// 인증 확인 및 데이터 패칭이 끝날 때까지 라우트 전환을 기다리도록 설정
export const instant = false;

export default async function DashboardPage() {
    // Spring Boot의 /api/auth/me 호출
  const res = await fetchWithAuth('/api/auth/me')
  //토큰이 없거나 만료된 경우 로그인페이지로 이동
  if(!res.ok){
    redirect('/login')
  }
  const userInfo = res.text();

  return(
    <div className="max-w-md mx-auto mt-20 p-6 border rouned-lg">
      <h1 className="text-xl font-bold mb-4">마이페이지</h1>
      <p>{userInfo}</p>
      <form action={logoutAction}>
        <button type="submit" 
        className="bg-red-500 text-white px-4 py-2 rounded">
          로그아웃
        </button>
      </form>
    </div>
  )
  
}