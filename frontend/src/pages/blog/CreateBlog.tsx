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
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { z } from "zod";
import { toast } from "sonner";
import { useCreateMutation } from "@/redux/modules/blog/blog.api";
import { useGetCategoriesQuery } from "@/redux/modules/category/category.api";

const formSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  subTitle: z.string().min(3, "Subtitle must be at least 3 characters"),
  blogDetails: z
    .string()
    .min(10, "Blog content must be at least 10 characters"),
  imageURL: z.string().url("Provide a valid image URL"),
  category: z.string().min(1, "Please select a category"),
});

function CreateBlog() {
  const { data: allCategories } = useGetCategoriesQuery(undefined);
  const [createBlog] = useCreateMutation();
  //   const navigate = useNavigate();

  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      title: "",
      subTitle: "",
      blogDetails: "",
      imageURL: "",
      category: "",
    },
    resolver: zodResolver(formSchema),
  });
  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    console.log(data);

    try {
      const res = await createBlog(data).unwrap();
      if (res.status == "success") {
        toast.success("Blog added successfully");
      }
      //   navigate("/me/all-categories");
    } catch (error) {
      toast.error("Something error");
      console.log(error);
    }
  };

  return (
    <div className="py-10 flex items-center justify-center">
      <div className="max-w-md w-full flex flex-col items-center border p-4 rounded-lg">
        <p className="mt-4 text-xl font-semibold tracking-tight">
          Create Category
        </p>

        <div className="my-7 w-full flex items-center justify-center overflow-hidden">
          <Separator />
        </div>
        <Form {...form}>
          <form
            className="w-full space-y-4"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Title" className="w-full" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="subTitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sub Title</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Sub Title"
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
              name="blogDetails"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Blog Details</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Blog Details"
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
              name="imageURL"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image URL</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Image URL"
                      className="w-full"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {allCategories && (
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category Title</FormLabel>
                    <FormControl>
                      <Select {...field} onValueChange={field.onChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Theme" />
                        </SelectTrigger>
                        <SelectContent>
                          {allCategories.data.map((cat: any) => (
                            <SelectItem key={cat._id} value={cat._id}>
                              {cat.title}{" "}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <Button type="submit" className="mt-4 w-full">
              Save Category
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}

export default CreateBlog;
