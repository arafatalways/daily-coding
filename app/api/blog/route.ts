import { connectToDB } from "@/lib/db";
import { Blog } from "@/model/blog.model";

export async function GET() {
  await connectToDB();
  const blogs = await Blog.find();

  return Response.json({
    status: "success",
    message: " All Blogs here",
    data: blogs,
  });
}

export async function POST(request: Request) {
  await connectToDB();
  const blog = await Blog.insertOne(await request.json());

  return Response.json({
    status: "success",
    message: "Blog created succesfully",
    data: blog,
  });
}
