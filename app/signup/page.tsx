'use client';
import Link from "next/link"
import { useActionState } from "react"
import { signupAction } from "../actions/auth"

export default function SignupPage(){
  const [state, formAction,isPending] = useActionState(signupAction,null)
  return(
    <div className="max-w-sm mx-auto mt-20 p-6 border rounded-lg shadow-sm">
      <h1 className="text-2xl font-bold mb-6">회원가입</h1>
      <form action={formAction} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-sm font-medium text-gray-700">이름</label>
          <input type="text"
                id="name"
                name="name" 
                required
                placeholder="홍길동"
                className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-medium text-gray-700">이메일</label>
          <input type="email" 
                 id="email"
                 name="email" placeholder="example@email.com"
                 required
                 className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

       <div className="flex flex-col gap-1">
          <label htmlFor="password" className="text-sm font-medium text-gray-700">비밀번호</label>
          <input type="password" 
                  id="password"
                  name="password" placeholder="비밀번호 입력"
                  minLength={6}
                  required
                  className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
       </div>
       {/* Spring boot에서 반환한 중복 이메일 등의 에러메시지 표시 */}
       {/* {
          state?.error && (
            <p className="text-red-500 text-sm"> {state.error}</p>
          )
       } */}
       <button
          type="submit"
          className="bg-blue-600 text-white p-2 rouned mt-2 hover:bg-blue-700
          disabled:bg-gray-400 transition-colors">
        {
          isPending ? '가입 처리중..'  : '회원가입'
        }
       </button>
      </form>
      <p className="mt-4 text-center text-sm text-gray-600">
        이미 계정이 있으신가요? {' '}
        <Link href='/login' className="text-blue-600 hover:underline">로그인</Link>
      </p>

    </div>
  )
}