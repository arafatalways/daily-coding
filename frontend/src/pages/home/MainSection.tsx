import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  BadgeDollarSign,
  Bike,
  BookHeart,
  BriefcaseBusiness,
  ChevronRight,
  Cpu,
  FlaskRound,
  HeartPulse,
  Scale,
  Star,
} from "lucide-react";
import { Link } from "react-router";

const blogs = [
  {
    id: 1,
    title: "A beginner's guide to blockchain for engineers",
    category: "Technology",
    readTime: "5 min read",
    isPremium: true,
  },
  {
    id: 2,
    title: "How AI is transforming the business world",
    category: "Business",
    readTime: "6 min read",
    isPremium: false,
  },
  {
    id: 3,
    title: "Top 10 habits for a healthy lifestyle",
    category: "Health",
    readTime: "7 min read",
    isPremium: true,
  },
  {
    id: 4,
    title: "The rise of sports analytics in 2025",
    category: "Sports",
    readTime: "4 min read",
    isPremium: false,
  },
];

const categories = [
  { name: "Technology", totalPosts: 10, icon: Cpu },
  { name: "Business", totalPosts: 5, icon: BriefcaseBusiness },
  { name: "Finance", totalPosts: 8, icon: BadgeDollarSign },
  { name: "Health", totalPosts: 12, icon: HeartPulse },
  { name: "Lifestyle", totalPosts: 15, icon: BookHeart },
  { name: "Politics", totalPosts: 20, icon: Scale },
  { name: "Science", totalPosts: 25, icon: FlaskRound },
  { name: "Sports", totalPosts: 30, icon: Bike },
];

const MainSection = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10 lg:py-16 flex flex-col lg:flex-row gap-12">
      {/* ---------- Sidebar Section ---------- */}
      <aside className="lg:w-[280px] sticky top-8 space-y-4">
        <h3 className="text-2xl font-bold tracking-tight">Categories</h3>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-1 gap-3">
          {categories.map((category) => (
            <div
              key={category.name}
              className="flex items-center justify-between gap-2 bg-muted p-3 rounded-lg dark:bg-muted/20 hover:bg-muted/40 transition"
            >
              <div className="flex items-center gap-3">
                <category.icon className="h-5 w-5 text-primary" />
                <span className="font-medium">{category.name}</span>
              </div>
              <Badge className="px-2 rounded-full bg-primary/10 text-primary">
                {category.totalPosts}
              </Badge>
            </div>
          ))}
        </div>
      </aside>

      {/* ---------- Blog Section ---------- */}
      <div className="flex-1">
        <h2 className="text-3xl text-center font-bold mb-6">Our Blogs</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <Card
              key={blog.id}
              className="relative overflow-hidden rounded-xl hover:border-primary/40 shadow-sm hover:shadow-md transition-all"
            >
              {/* ✅ Premium badge */}
              {blog.isPremium && (
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-yellow-400 text-black px-2 py-0.5 text-xs font-semibold rounded-md shadow">
                  <Star className="w-3 h-3 fill-black" />
                  Premium
                </div>
              )}

              <CardHeader className="p-0">
                <div className="aspect-video bg-muted w-full border-b" />
              </CardHeader>

              <CardContent className="pb-6 px-5">
                <div className="flex items-center gap-3">
                  <Badge className="bg-primary/10 text-primary hover:bg-primary/10 shadow-none">
                    {blog.category}
                  </Badge>
                  <span className="font-medium text-xs text-muted-foreground">
                    {blog.readTime}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold leading-tight">
                  {blog.title}
                </h3>

                <Button asChild size="sm" className="mt-5 shadow-none">
                  <Link to="/single-blog" className="flex items-center gap-1">
                    Read more <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MainSection;
