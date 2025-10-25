// app/api/chatbot/route.ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
   const { message } = await request.json();
   console.log(message);

  const reply = `I received your message about ${message}. Have a good day.`
  return NextResponse.json({reply})
}

