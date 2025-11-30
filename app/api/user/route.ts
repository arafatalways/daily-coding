import { json } from "stream/consumers";

export async function GET(request: Request) {
  const users = [{ id: 3, title: "hi" }];

  //   return new Response(JSON.stringify(users), {
  //     status: 200,
  //     headers: { "Content - Type": "application/json" },
  //   });

  return Response.json(users);
}
