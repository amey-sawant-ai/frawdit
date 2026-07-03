import getClientPromise from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    // Validate email presence
    if (!email || typeof email !== "string") {
      return Response.json(
        { error: "Email is required." },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return Response.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const client = await getClientPromise();
    const db = client.db();
    const collection = db.collection("WaitlistSignup");

    // Check for duplicates
    const existing = await collection.findOne({ email: normalizedEmail });
    if (existing) {
      return Response.json(
        { message: "You're already on the waitlist!" },
        { status: 200 }
      );
    }

    // Insert new signup
    await collection.insertOne({
      email: normalizedEmail,
      submittedAt: new Date(),
    });

    return Response.json(
      { message: "You're on the list! We'll be in touch." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Waitlist signup error:", error);
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
