export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-4xl font-bold text-brand">Peterson's Car Rental</h1>
      <p className="text-lg">Not just a car hire - We are your travel partner</p>
      <button className="rounded-lg bg-accent px-6 py-3 font-semibold text-white hover:opacity-90">
        Browse Cars
      </button>
    </main>
  );
}