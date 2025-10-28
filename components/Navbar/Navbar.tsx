import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-slate-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Title */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="text-2xl font-bold text-blue-400 hover:text-blue-300 transition"
            >
              Redux Practice
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="flex space-x-8">
            <Link
              href="/"
              className="hover:text-blue-400 transition px-3 py-2 rounded-md text-sm font-medium"
            >
              Home
            </Link>
            <Link
              href="/counter"
              className="hover:text-blue-400 transition px-3 py-2 rounded-md text-sm font-medium"
            >
              Counter
            </Link>
            <Link
              href="/todos"
              className="hover:text-blue-400 transition px-3 py-2 rounded-md text-sm font-medium"
            >
              Todos
            </Link>
            <Link
              href="/posts"
              className="hover:text-blue-400 transition px-3 py-2 rounded-md text-sm font-medium"
            >
              Posts
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
