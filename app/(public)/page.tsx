import { Button } from "@/components/ui/button";
import Link from "next/link";

const Page = async () => {
  const res = await fetch("https://abc.madrasatuahmad.com/api/courses", {
    cache: "no-cache",
  });
  const data = await res.json();
  const courses = data.data.data;

  return (
    <div className="mx-auto ">
      {courses.map((item: any) => (
        <div key={item.id}>
          <p></p>
          <h1>
            {" "}
            ({item.id}) {item.title}
          </h1>
          <Button>
            <Link href={`/${item.id}`}>Read more</Link>
          </Button>
        </div>
      ))}
    </div>
  );
};

export default Page;
