import { Link } from "react-router-dom";

import { UserRoundCheck } from 'lucide-react';


export const Chatheader = () => {
 
  return (
    <header>
      <nav className="fixed z-20 w-full bg-white backdrop-blur md:relative dark:bg-zinc-950/50 lg:dark:bg-transparent">
        <div className="flex items-center justify-between px-4 py-3 lg:py-4">
          <Link
            to="/"
            aria-label="home"
            className="flex items-center space-x-2 font-semibold"
          >
            MediLens
          </Link>

          {/* <Button asChild  size="sm" className="rounded-full h-8 w-8"> */}
          <div className="rounded-full h-8 w-8">

           <UserRoundCheck/   >
          </div>
          {/* </Button> */}
        </div>
      </nav>
    </header>
  );
};
