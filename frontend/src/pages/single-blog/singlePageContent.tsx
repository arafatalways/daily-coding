import { Badge } from "@/components/ui/badge"


export const SinglePageContent = () => {
  return (
    <div>
          <div className="w-full flex flex-col gap-16 items-center justify-center px-6 py-16">
            <div className="text-center max-w-3xl mt-6">
                <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl md:leading-[1.2] font-semibold tracking-tighter">
                    Customized Shadcn UI Blocks & Components
                </h1>
                <div className="flex items-center gap-3 justify-center py-6">
                    <Badge className="bg-primary/10 text-primary font-medium shadow-none">
                        Technology
                    </Badge>
                    <span className="text-xs text-muted-foreground">5 min read</span>
                </div>
            </div>
            <div className="container mx-auto">
                <img className="w-full" src="https://i.postimg.cc/zf6zv1kQ/pexels-fotios-photos-1006293.jpg" alt="image" />
            </div>
        </div>
    </div>
  )
}
