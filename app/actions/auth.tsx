'use server'
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const SPRING_API_URL = process.env.SPRING_API_URL || 'http://localhost:8080'

//1. 회원가입
export async function signupAction (prevState:any, formData :FormData) {
  const email = formData.get('email');
  const password = formData.get('password');
  const name = formData.get('name');


  const res = await fetch(`${SPRING_API_URL}/api/auth/signup`,{
    method : 'POST',
    headers : {'Content-Type': 'application/json'},
    body : JSON.stringify({email,password,name})
  });

  if(!res.ok){
    const errorMsg = await res.text();
    return {error : errorMsg || '회원가입 실패'}
  }

  redirect('/login')
}

//2. 로그인
export async function loginAction (prevState:any, formData :FormData) {
  const email = formData.get('email');
  const password = formData.get('password');


  const res = await fetch(`${SPRING_API_URL}/api/auth/login`,{
    method : 'POST',
    headers : {'Content-Type': 'application/json'},
    body : JSON.stringify({email,password})
  });

  if(!res.ok){
   return {error :'이메일 또는 비밀번호 오류!!'}
  }

  const data = await res.json(); // { accessToken: "..." }
  //Next.js 15+ 기준 cookies()는 비동기(await) 호출
  const cookieStore = await cookies(); 
  cookieStore.set('accessToken', data.accessToken, {
    httpOnly : true, // JavaScript(document.cookie)로 접근 불가 (XSS 방어)
    secure : process.env.NODE_ENV === 'production', // HTTPS 환경에서만 전송
    sameSite : 'lax', // CSRF 방어
    path : '/',
    maxAge : 60*30 //30분 (Spring Boot JWT 만료 시간과 일치)
  });
  redirect('/dashboard')
}  

//3. 로그아웃
export async function logoutAction () {
  const cookieStore = await cookies();
  cookieStore.delete('accessToken');
  redirect('/login')
} 