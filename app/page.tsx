import { Suspense } from 'react';
import { cookies } from 'next/headers';
import Link from 'next/link';

// 1. 쿠키 확인 및 조건부 렌더링을 담당하는 비동기 서버 컴포넌트 분리
async function AuthButtons() {
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.has('accessToken');

  if (isLoggedIn) {
    return (
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link 
          href="/dashboard" 
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg transition"
        >
          마이페이지로 이동
        </Link>
        <form>
          <button 
            type="submit" 
            className="w-full sm:w-auto bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium px-6 py-2.5 rounded-lg transition"
          >
            로그아웃
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <Link 
        href="/login" 
        className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg transition"
      >
        로그인
      </Link>
      <Link 
        href="/signup" 
        className="bg-white hover:bg-gray-50 text-gray-800 font-medium px-6 py-2.5 rounded-lg border transition"
      >
        회원가입
      </Link>
    </div>
  );
}



//2. 메인 페이지 (정적 쉘은 즉시 렌더링)
export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50">
      <div className="max-w-lg w-full bg-white p-8 rounded-xl shadow-sm border text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          서비스 메인화면
        </h1>
        <p className="text-gray-600 mb-8">
          Next.js 와 Spring Boot로 구축된 인증 서비스
        </p>

        {/* 동적 데이터(쿠키)가 필요한 부분만 Suspense로 감싸기 */}
        <Suspense fallback={<div>로딩 중...</div>}>
          <AuthButtons />
        </Suspense>
      </div>
    </main>
  );
}