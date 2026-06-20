import Navbar from "./Navbar";

export default function PageLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <div className="h-24 md:h-32" />
      <main className="container mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col gap-4 py-4 md:gap-6 md:py-8">
        {children}
      </main>
      <footer className="bg-background">
        <div className="container flex flex-col items-center justify-between gap-4 py-10 md:flex-row md:py-6" />
      </footer>
    </div>
  );
}
