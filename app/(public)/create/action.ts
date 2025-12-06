export const formData = async (formData: FormData) => {
  "use server";

  const blog = {
    title: formData.get("title"),
    description: formData.get("description"),
  };

  const res = await fetch("http://localhost:3000/api/blog", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(blog),
  });
};
