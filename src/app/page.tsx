import Hero from "@/components/Hero";
import ProblemSolution from "@/components/ProblemSolution";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Board from "@/components/Board";
import Investors from "@/components/Investors";

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemSolution />
      <HowItWorks />
      <Pricing />
      <Board />
      <Investors />
    </>
  );
}
