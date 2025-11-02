import DashboardLayout from "@/components/layout/DashboardLayout";
import { FrontLayout } from "@/components/layout/FrontLayout";
import { LogIn } from "@/pages/auth/LogIn";
import { ResetPassword } from "@/pages/auth/ResetPassword";
import { SendOtp } from "@/pages/auth/SendOtp";
import { SignUp } from "@/pages/auth/SignUp";
import { VerifyOtp } from "@/pages/auth/VerifyOtp";
import CreateBlog from "@/pages/blog/CreateBlog";
import { Allcategories } from "@/pages/category/Allcategories";
import CreateCategory from "@/pages/category/CreateCategory";
import EditCategory from "@/pages/category/EditCategory";
import Contact from "@/pages/contact/Contact";
import HomePage from "@/pages/home";
import SingleBlog from "@/pages/single-blog";
import { WithAuth } from "@/utils/withAuth";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    Component: FrontLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "/single-blog",
        Component: SingleBlog,
      },
      {
        path: "/contact",
        Component: Contact,
      },
      {
        path: "/log-in",
        Component: LogIn,
      },
      {
        path: "/sign-up",
        Component: SignUp,
      },
      {
        path: "/send-otp",
        Component: SendOtp,
      },
      {
        path: "/verify-otp",
        Component: VerifyOtp,
      },
      {
        path: "/reset-password",
        Component: ResetPassword,
      },
    ],
  },
  {
    path: "me",
    Component: WithAuth(DashboardLayout),
    children: [
      {
        path: "create-category",
        Component: CreateCategory,
      },
      {
        path: "all-categories",
        Component: Allcategories,
      },
      {
        path: "edit-categories/:id",
        Component: EditCategory,
      },
      {
        path: "create-blog",
        Component: CreateBlog,
      },
      {
        path: "all-blogs",
        Component: Allcategories,
      },
      {
        path: "edit-blog/:id",
        Component: EditCategory,
      },
    ],
  },
]);

export default router;
