
import { Link } from "react-router"

export const MainMenu = () => {

    const menus = [
        {
            id: 1,
            Link: "/",
            label: "Home"
        },
         {
            id: 2,
            Link: "/about",
            label: "About"
        },
         {
            id: 3,
            Link: "/blogs",
            label: "Blogs"
        },
         {
            id: 4,
            Link: "/contact",
            label: "Contact"
        }
    ]


return (
<div>
    <ul className="flex gap-x-6">
        {menus.map(item => (
        <li key={item.id}>
            <Link to={item.Link}>{item.label}</Link>
        </li>
        ))}
    </ul>
</div>

  )
}

