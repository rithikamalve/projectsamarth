import Ask from "@/components/ask/Ask";
import Header from "@/components/common/Header";

export default function Home() {
  return (
    <>
      <Header />
      <main className="container mx-auto max-w-7xl px-4 py-8 md:px-6">
        <Ask />
      </main>
    </>
  );
}
