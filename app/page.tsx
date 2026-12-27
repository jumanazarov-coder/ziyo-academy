import { Advantages } from "@/components/advantages";
import { ApplyForm } from "@/components/apply-form";
import { Courses } from "@/components/courses";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Courses />
        <Advantages />
        <ApplyForm />
      </main>
      <Footer />
    </>
  );
}
