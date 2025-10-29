import { ModeToggle } from "@/components/mode-toggle";
import { Logo } from "@/components/ui/Logo";
import { MainMenu } from "@/components/ui/MainMenu";
import { SearchBar } from "@/components/ui/SearchBar";
import { Button } from "@/components/ui/button";
import { useMeQuery } from "@/redux/modules/auth/auth.api";
import { Link } from "react-router";

function Navbar() {
  const { data, isError } = useMeQuery(undefined);
  return (
    <div className="bg-white relative z-20">
      <nav className="absolute top-6 inset-x-4 h-16 bg-background border dark:border-slate-700/70 max-w-(--breakpoint-xl) mx-auto rounded-full">
        <div className="h-full flex items-center justify-between mx-auto px-4">
          <Link to="/">
            <Logo />
          </Link>

          <MainMenu />
          <div className="flex items-center gap-3">
            <Button asChild variant="outline" className="hidden sm:inline-flex">
              {data && !isError ? (
                <Link to="/me">Dashboard</Link>
              ) : (
                <Link to="/log-in">Login</Link>
              )}
            </Button>
            <SearchBar />
            <ModeToggle />
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
