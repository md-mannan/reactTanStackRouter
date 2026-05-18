import { Link, Outlet, createRootRoute } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: () => {
    return (
      <div className="min-h-screen  bg-gray-50 text-white">
        <header className="  flex p-4 justify-between bg-green-400">
          <h2 className="text-5xl  ">React Component Architecture</h2>
          <nav className="text-2xl space-x-4">
            <Link
              className="[&.active]:font-bold [&.active]:border-teal-900 py-1  [&.active]:bg-teal-500 rounded px-2 "
              to="/"
            >
              Home
            </Link>
            <Link
              className="[&.active]:font-bold [&.active]:border-teal-900 py-1  [&.active]:bg-teal-500 rounded px-2 "
              to="/playground"
            >
              Playground
            </Link>
            <Link
              className="[&.active]:font-bold [&.active]:border-teal-900 py-1  [&.active]:bg-teal-500 rounded px-2 "
              to="/about"
            >
              About
            </Link>
          </nav>
        </header>
        <main className="p-6 text-gray-700 text-2xl flex items-center justify-center">
          <Outlet />
        </main>
      </div>
    );
  },
});
