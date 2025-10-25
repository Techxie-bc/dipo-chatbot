import { useState } from "react";

interface Message {
  role: 'user' | 'bot'
  text: string;

}

export default async function Home() {
  const baseUrl = 'http://localhost:3000'


  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])

  // fxn to send message
  const sendMessage = async () => {
    if (input.trim() === '') return;
    
  }



  return (
    <>
      <div className="flex flex-col bg-gray-500 items-center justify-center h-screen">
        <h1 className="text-6xl my-4 font-bold text-white ">Chatbot</h1>
        <div className="w-2/4 bg-white shadow-lg rounded-2xl p-10 flex flex-col items-center justify-center h-[500px]">
          {/* chat window */}
          <div className="flex flex-col gap-2 w-[90%]  h-80 overflow-y-auto border rounded-lg p-2">
            <div className="bg-blue-500 rounded-lg p-2 w-1/2 my-2 ">
              <p className="text-white font-bold self-start">hello</p>
            </div>
            <div className="bg-green-500 self-end rounded-lg p-2 w-1/2 text-white font-bold">
              hi
            </div>
          </div>
          {/* chat input */}
          <div className="flex gap-2 w-[90%] my-4">
            <input type="text" placeholder="Type your message..." className="flex-1 rounded-lg border p-2" />
            <button className="bg-blue-500 rounded-lg p-2 text-white font-bold cursor-pointer">Send</button>
          </div>
        </div>
      </div>

    </>
  );
}
