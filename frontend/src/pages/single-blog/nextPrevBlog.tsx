import { Badge } from "lucide-react"
import { Link } from "react-router"

export const NextPrevBlog = () => {
  return (
    <div>
         <div className=" mx-7 mb-12">
          <ul className="flex justify-between">
            <li className="max-w-[300px] bg-muted p-5 rounded-2xl border">
             <Link to="/">
              <h4>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Perspiciatis, sapiente.</h4>
                 <div className="flex items-center gap-3 py-3 pb-2">
                    <Badge className="bg-primary/10 text-primary font-medium shadow-none">
                        Technology
                    </Badge>
                    <span className="text-xs text-muted-foreground">5 min read</span>
                </div>
             </Link>
            </li>
             <li className="max-w-[300px] bg-muted p-5 rounded-2xl border">
              <Link to="/">
              <h4>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Perspiciatis, sapiente.</h4>
                 <div className="flex items-center gap-3 py-3 pb-2">
                    <Badge className="bg-primary/10 text-primary font-medium shadow-none">
                        Technology
                    </Badge>
                    <span className="text-xs text-muted-foreground">5 min read</span>
                </div>
             </Link>
            </li>
          </ul>
        </div>
    </div>
  )
}
