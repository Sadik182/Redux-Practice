import Counter from "@/components/Counter/Counter";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Welcome to Redux Practice
        </h1>
        <Counter />
      </div>
    </main>
  );
}
