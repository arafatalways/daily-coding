import { connectToDB } from "@/lib/db";
import { Blog } from "@/model/blog.model";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await connectToDB();

  const getBlog = await Blog.find({ _id: id });

  return Response.json({
    status: "success",
    massege: "Blog retrieve successfully",
    data: getBlog,
  });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await connectToDB();
  await Blog.findByIdAndUpdate(id, await request.json());

  return Response.json({
    status: "success",
    massege: "Blog update successfully",
  });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await connectToDB();

  await Blog.findByIdAndDelete(id, await request.json());
  return Response.json({
    status: "success",
    massege: "Blog deleted successfully",
  });
}
