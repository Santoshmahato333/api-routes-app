import { user } from "@/app/util/db";
import { NextResponse } from "next/server";

// GET /api/users - Retrieve all users
export async function GET() {
    try {
        return NextResponse.json(
            { success: true, data: user, count: user.length },
            { status: 200 }
        );
    } catch (error) {
        console.error("GET Error:", error);
        return NextResponse.json(
            { success: false, error: "Internal server error" },
            { status: 500 }
        );
    }
}

// POST /api/users - Create a new user
export async function POST(request: Request) {
    try {
        // Validate Content-Type header
        const contentType = request.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
            return NextResponse.json(
                { success: false, error: "Content-Type must be application/json" },
                { status: 400 }
            );
        }

        // Read and validate request body
        const text = await request.text();
        if (!text) {
            return NextResponse.json(
                { success: false, error: "Request body is required" },
                { status: 400 }
            );
        }

        // Parse JSON
        let payload;
        try {
            payload = JSON.parse(text);
        } catch (jsonError) {
            return NextResponse.json(
                { success: false, error: "Invalid JSON format" },
                { status: 400 }
            );
        }

        // Validate required fields
        if (!payload.name || !payload.email || !payload.age) {
            return NextResponse.json(
                { success: false, error: "Name, email, and age are required" },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(payload.email)) {
            return NextResponse.json(
                { success: false, error: "Invalid email format" },
                { status: 400 }
            );
        }

        // Validate age
        if (typeof payload.age !== 'number' || payload.age < 0 || payload.age > 150) {
            return NextResponse.json(
                { success: false, error: "Age must be a number between 0 and 150" },
                { status: 400 }
            );
        }

        // Create new user
        const newUser = {
            id: user.length > 0 ? Math.max(...user.map(u => u.id)) + 1 : 1,
            name: payload.name.trim(),
            email: payload.email.trim().toLowerCase(),
            age: payload.age
        };

        user.push(newUser);

        return NextResponse.json(
            { success: true, message: "User created successfully", data: newUser },
            { status: 201 }
        );
    } catch (error) {
        console.error("POST Error:", error);
        return NextResponse.json(
            { success: false, error: "Internal server error" },
            { status: 500 }
        );
    }
}

