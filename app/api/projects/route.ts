import { getProjects } from "@/lib/projects";

const ALLOWED_TECHS = ["React", "Next.js", "JavaScript"] as const;
const ALLOWED_STATUSES = ["In progress", "Completed"] as const;
export async function GET() {
  const projects = await getProjects();
  return Response.json(projects);
}

export async function POST(request: Request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "body must be valid JSON" }, { status: 400 });
  }
  if (typeof body !== "object" || body === null) {
    return Response.json(
      { error: "body must be a JSON object" },
      { status: 400 },
    );
  }

  if (typeof body.title !== "string" || body.title.trim() === "") {
    return Response.json(
      { error: "title must be a non-empty string" },
      { status: 400 },
    );
  }

  if (body.title.length > 60) {
    return Response.json(
      { error: "title must be at most 60 characters" },
      { status: 400 },
    );
  }

  if (typeof body.description !== "string" || body.description.trim() === "") {
    return Response.json(
      { error: "description must be a non-empty string" },
      { status: 400 },
    );
  }

  if (!ALLOWED_TECHS.includes(body.tech)) {
    return Response.json(
      { error: `tech must be React, Next.js or JavaScript` },
      { status: 400 },
    );
  }

  if (!ALLOWED_STATUSES.includes(body.status)) {
    return Response.json(
      { error: `status must be "In progress" or "Completed"` },
      { status: 400 },
    );
  }

  if (typeof body.url !== "string" && typeof body.url !== "undefined") {
    return Response.json({ error: "url must be a string" }, { status: 400 });
  }

  if (
    typeof body.url === "string" &&
    body.url.startsWith("https://") !== true
  ) {
    return Response.json(
      { error: "url must be a string starting with https://" },
      { status: 400 },
    );
  }
  return Response.json({ received: body }, { status: 201 });
}
