import { dbConnect } from "@/db/mongodb";
import User from "@/models/user.model";
import hashPass from "@/utils/hashPass";
import { NextResponse } from "next/server";

export async function GET() {
  await dbConnect();

  const users = await User.find();

  return NextResponse.json({
    status: 200,
    message: "User retrieved successfully",
    data: users,
  });
}

export async function POST(req: Request) {
  await dbConnect();
  const reqData = await req.json();

  const user = await User.insertOne({
    name: reqData.name,
    email: reqData.email,
    password: await hashPass(reqData.password),
    role: reqData.role,
  });

  return NextResponse.json({
    status: 201,
    massege: "User created successfully",
    data: user,
  });
}
