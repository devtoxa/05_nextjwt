import { NextRequest, NextResponse } from "next/server";

export function proxy(request : NextRequest){
  const token = request.cookies.get('accessToken')?.value
  const {pathname}  = request.nextUrl;

  //토큰이 없는데 보호된 경로에 접근하려는 경우
  if(!token && pathname.startsWith('/dashboard')){
    return NextResponse.redirect(new URL('/login', request.url))
  }

  //이미 로그인했는데 로그인/회원가입 페이지에 접근하려는 경우

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login', '/signup'],
};