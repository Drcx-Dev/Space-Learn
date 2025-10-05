import Image from "next/image";
import Firstpage from "./components/firstpage";
import QuizPage from "./components/quiz/[topic]/page";

export default function Home() {
  return (
    <section>
      <Firstpage />
    </section>
  );
}
