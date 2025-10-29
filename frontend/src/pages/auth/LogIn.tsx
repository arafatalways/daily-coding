import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLoginMutation } from "@/redux/modules/auth/auth.api";
import { toast } from "sonner";
import PasswordInput from "@/components/passwordInput";

const formSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6, "Password must be at least 8 characters long"),
});

export const LogIn = () => {
  const navigate = useNavigate();
  const [login] = useLoginMutation();

  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(formSchema),
  });
  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      const res = await login(data).unwrap();
      if (res.status == "success") {
        toast.success("you are logged in successfully");
        navigate("/");
      }
    } catch (error) {
      toast.error("log in failed");
      console.log(error);
    }
  };

  return (
    <div>
      <div className="min-h-screen flex items-center justify-center">
        <div className="max-w-xs w-full flex flex-col items-center">
          <p className="mt-4 text-xl font-semibold tracking-tight">
            Log in to your account
          </p>

          <div className="my-7 w-full flex items-center justify-center overflow-hidden">
            <Separator />

            <Separator />
          </div>
          <Form {...form}>
            <form
              className="w-full space-y-4"
              onSubmit={form.handleSubmit(onSubmit)}
            >
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="Email"
                        className="w-full"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <PasswordInput placeholder="Password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="mt-4 w-full">
                Log in
              </Button>
            </form>
          </Form>
          <div className="mt-5 space-y-5">
            <Link
              to="/send-otp"
              className="text-sm block underline text-muted-foreground text-center"
            >
              Forgot your password?
            </Link>
            <p className="text-sm text-center">
              Don&apos;t have an account?
              <Link
                to="/sign-up"
                className="ml-1 underline text-muted-foreground"
              >
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
