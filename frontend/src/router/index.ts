
import DashboardLayout from '@/components/layout/DashboardLayout';
import { FrontLayout } from '@/components/layout/FrontLayout';
import { LogIn } from '@/pages/auth/LogIn';
import { LogOut } from '@/pages/auth/LogOut';
import { ResetPassword } from '@/pages/auth/ResetPassword';
import { SendOtp } from '@/pages/auth/SendOtp';
import { SignUp } from '@/pages/auth/SignUp';
import { VerifyOtp } from '@/pages/auth/VerifyOtp';
import Contact from '@/pages/contact/Contact';
import HomePage from '@/pages/home';
import SingleBlog from '@/pages/single-blog';
import { WithAuth } from '@/utils/withAuth';
import { createBrowserRouter } from "react-router";


const router = createBrowserRouter ([
    {
        path: "/",
        Component: FrontLayout,
        children: [
            {
                index: true,
                Component: HomePage
            },
            {
                path: "/single-blog",
                Component: SingleBlog
            },
            {
                path: "/contact",
                Component: Contact
            },
            {
                path: "/log-in",
                Component: LogIn
            },
            {
                path: "/log-out",
                Component: LogOut
            },
            {
                path: "/sign-up",
                Component: SignUp
            },
            {
                path: "/send-otp",
                Component: SendOtp
            },
            {
                path: "/verify-otp",
                Component: VerifyOtp
            },
            {
                path: "/reset-password",
                Component: ResetPassword
            },
        ]
    },
    {
        path: "me",
        Component: WithAuth(DashboardLayout)
    }
])


export default router;