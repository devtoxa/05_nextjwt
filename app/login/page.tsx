import { useActionState } from "react"
import { signupAction } from "../actions/auth"

export default function LoginPage() {
  const isPending = false
 // const [state, formAction,isPending] = useActionState(signupAction,null)
  return(
   <div className="max-w-sm mx-auto mt-20 p-6 border rounded-lg shadow-sm">
    <h1 className="text-2xl font-bold mb-6">로그인</h1>

    <form className="flex flex-col gap-4">
      <input name="email"
            type="email"
            placeholder="이메일"
            required
            className="border p-2 rounede" />
      <input name="password"
            type="password"
            placeholder="비밀번호"
            required
            className="border p-2 rounede" />      
      <button type="submit"
         className="bg-blue-600 text-white p-2 rouned hover:bg-blue-700
         disabled:bg-gray-400">
        {isPending ? '로그인 중...' : '로그인'}
      </button>      
    </form>



   </div>

  )


}
