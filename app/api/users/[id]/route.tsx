// Import user data array from database file
import { user } from "@/app/util/db";
// Import NextResponse for creating API responses
import { NextResponse } from "next/server";

/**
 * GET Handler - Retrieve a single user by ID
 * Endpoint: GET /api/users/[id]
 * Returns: User object if found, 404 if not found, 500 on error
 */
export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        // Extract user ID from URL parameters (params is a Promise in Next.js 15+)
        const { id } = await params;
        console.log("Params ID:", id);
        
        // Search for user in the array by matching ID
        const foundUser = user.find((u) => u.id === parseInt(id));
        
        // If user not found, return 404 error
        if (!foundUser) {
            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            );
        }
        
        // Return found user with 200 success status
        return NextResponse.json(foundUser, { status: 200 });
    } catch (error) {
        // Log error and return 500 server error
        console.error("GET Error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}

/**
 * PUT Handler - Update an existing user by ID
 * Endpoint: PUT /api/users/[id]
 * Body: { name: string, email: string, age: number }
 * Returns: Updated user object with success flag, or error message
 */
export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        // Extract user ID from URL parameters
        const { id } = await params;
        
        // Validate Content-Type header - must be application/json
        const contentType = request.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
            return NextResponse.json(
                { error: "Content-Type must be application/json" },
                { status: 400 }
            );
        }

        // Parse request body as JSON with error handling
        let payload;
        try {
            // Read body as text first to check if it exists
            const text = await request.text();
            if (!text) {
                return NextResponse.json(
                    { error: "Request body is required" },
                    { status: 400 }
                );
            }
            // Parse text to JSON
            payload = JSON.parse(text);
        } catch (jsonError) {
            // Return error if JSON is malformed
            return NextResponse.json(
                { error: "Invalid JSON format" },
                { status: 400 }
            );
        }

        // Debug logging to track request
        console.log("PUT ID:", id);
        console.log("PUT Payload:", payload);
        console.log("Current users array:", user);
        
        // Validate required fields are present in payload
        if (!payload.name || !payload.email || !payload.age) {
            return NextResponse.json(
                { error: "Name, Email, and Age are required" },
                { status: 400 }
            );
        }

        // Find user index in array by ID
        const userIndex = user.findIndex((u) => u.id === parseInt(id));
        console.log("User index found:", userIndex);
        
        // If user not found (index is -1), return 404 error
        if (userIndex === -1) {
            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            );
        }

        // Update user data at found index
        user[userIndex] = {
            id: parseInt(id),
            name: payload.name,
            email: payload.email,
            age: payload.age
        };
        
        // Debug logging to confirm update
        console.log("Updated user:", user[userIndex]);
        console.log("Users array after update:", user);
        
        // Return success response with updated user data
        return NextResponse.json({ 
            success: true,
            message: 'User updated successfully',
            data: user[userIndex]
        }, { status: 200 });

    } catch (error) {
        // Log error and return 500 server error
        console.error("PUT Error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}

/**
 * DELETE Handler - Remove a user by ID
 * Endpoint: DELETE /api/users/[id]
 * Returns: Deleted user object with success flag, or error message
 */
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        // Extract user ID from URL parameters
        const { id } = await params;
        console.log("DELETE ID:", id);
        console.log("Current users array:", user);
        
        // Find user index in array by ID
        const userIndex = user.findIndex((u) => u.id === parseInt(id));
        console.log("User index found:", userIndex);
        
        // If user not found (index is -1), return 404 error
        if (userIndex === -1) {
            console.log("User not found with ID:", id);
            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            );
        }

        // Remove user from array using splice (modifies original array)
        // splice returns array of removed items, [0] gets the first (and only) item
        const deletedUser = user.splice(userIndex, 1)[0];
        console.log("Deleted user:", deletedUser);
        console.log("Users array after delete:", user);
        
        // Return success response with deleted user data
        return NextResponse.json({ 
            success: true,
            message: 'User deleted successfully',
            data: deletedUser
        }, { status: 200 });
    } catch (error) {
        // Log error and return 500 server error
        console.error("DELETE Error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}