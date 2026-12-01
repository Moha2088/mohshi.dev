import { z } from "zod";

const contactSchema = z.object({
  name: z.string("Name is required").min(1).max(100),
  email: z.email("Email is required"),
  subject: z.string("Subject is required").min(5).max(100),
  message: z.string("Message is required").min(1).max(5000),
})

export default {
  async fetch(request, env) {
    console.log("Received request!", request.body)

    const { pathname } = new URL(request.url);

    if (!pathname.startsWith("/api/")) {
      return env.ASSETS.fetch(request);
    }

    if (pathname !== "/api/contact") {
      return Response.json({ error: "Not found" }, { status: 404 });
    }

    if (request.method !== "POST") {
      return Response.json(
        { error: "Method not allowed" },
        { status: 405, headers: { Allow: "POST" } },
      );
    }

    const parsed = contactSchema.safeParse(
      await request.json().catch(() => undefined),
    )

    if (!parsed.success) {
      return Response.json({ error: "Invalid form data" }, { status: 400 });
    }

    const {name , message, email,  subject } = parsed.data;

    try {
      await env.EMAIL.send({
        to: env.TO,
        from: env.FROM,
        subject: subject,
        html:`
            <h2 style="margin-bottom:20px">
                ${subject}
            </h2>
            
            <p style="margin-bottom:50px">${message}</p>

            <p style="font-size:15px;font-weight:bold">
                Name: ${name}
            </p>
            <p style="font-size:15px">
                Email: ${email}
            </p>
        `
      })

      return Response.json({ ok: true });
    } catch (error) {
      console.error(
        JSON.stringify({
          event: "contact_email_failed",
          message: error instanceof Error ? error.message : String(error),
        }),
      );

      return Response.json(
        { error: "Could not send message" },
        { status: 500 },
      );
    }
  }
} satisfies ExportedHandler<Env>;