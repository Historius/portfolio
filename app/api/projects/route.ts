import { getProjects } from "@/lib/projects";

const ALLOWED_TECHS = ["React", "Next.js", "JavaScript"] as const;

export async function GET() {
  const projects = await getProjects();
  return Response.json(projects);
}

export async function POST(request: Request) {
  const body = await request.json();

  if (typeof body.title !== "string" || body.title.trim() === "") {
    return Response.json(
      { error: "title must be a none empty string" },
      { status: 400 },
    );
  }

  if (typeof body.description !== "string" || body.description.trim() === "") {
    return Response.json(
      { error: "description must be a none empty string" },
      { status: 400 },
    );
  }

  if (!ALLOWED_TECHS.includes(body.tech)) {
    return Response.json(
      { error: `tech must be React, Next.js or JavaScript` },
      { status: 400 },
    );
  }
  return Response.json({ received: body }, { status: 201 });
}
