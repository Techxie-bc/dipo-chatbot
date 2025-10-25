// app/api/fetchMessage/route.ts
import { NextResponse } from "next/server";

export async function GET() {
    const data = [
        {
            id: 1, name: "Tunde Alabi", age: 13
        },
        {
            id: 2, name: "Tope Okun", age: 14
        },
        {
            id: 3, name: "Adebayo Aden", age: 15
        },
        {
            id: 4, name: "Obum Eze", age: 13
        },
        {
            id: 5, name: "Adebola Adebayo", age: 11
        },
    ]
    return NextResponse.json({ data });
}