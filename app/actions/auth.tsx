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