"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

const quizData = {
  planets: [
    {
      question: "Which planet is the smallest in our solar system?",
      options: ["Earth", "Mercury", "Mars", "Venus"],
      answer: "Mercury",
    },
    {
      question: "Which planet is closest to the Sun?",
      options: ["Mercury", "Venus", "Earth", "Mars"],
      answer: "Mercury",
    },
    {
      question: "Which planet has no moons?",
      options: ["Mercury", "Earth", "Venus", "Mars"],
      answer: "Mercury",
    },
    {
      question: "How long is a day on Mercury?",
      options: ["59 Earth days", "88 Earth days", "365 days", "225 days"],
      answer: "59 Earth days",
    },
    {
      question: "Which planet is the only one known to support life?",
      options: ["Mars", "Earth", "Venus", "Neptune"],
      answer: "Earth",
    },
    {
      question: "What percentage of Earth’s surface is covered by water?",
      options: ["50%", "60%", "71%", "80%"],
      answer: "71%",
    },
    {
      question: "What is Earth’s atmosphere mostly composed of?",
      options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"],
      answer: "Nitrogen",
    },
    {
      question: "Which planet is known as the 'Red Planet'?",
      options: ["Mars", "Venus", "Jupiter", "Saturn"],
      answer: "Mars",
    },
    {
      question: "Which planet has the tallest volcano?",
      options: ["Earth", "Mars", "Jupiter", "Saturn"],
      answer: "Mars",
    },
    {
      question: "Which planet rotates on its side?",
      options: ["Uranus", "Neptune", "Saturn", "Jupiter"],
      answer: "Uranus",
    },
    {
      question: "Which planet has the fastest winds?",
      options: ["Neptune", "Jupiter", "Saturn", "Earth"],
      answer: "Neptune",
    },
    {
      question: "Which planet has the longest day?",
      options: ["Venus", "Mercury", "Earth", "Mars"],
      answer: "Venus",
    },
    {
      question: "Which planet has the shortest year?",
      options: ["Mercury", "Venus", "Earth", "Mars"],
      answer: "Mercury",
    },
    {
      question: "Which planet has a Great Red Spot?",
      options: ["Jupiter", "Saturn", "Mars", "Neptune"],
      answer: "Jupiter",
    },
    {
      question: "Which planet has the most moons?",
      options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
      answer: "Saturn",
    },
    {
      question: "Which planet has a hexagonal storm at its north pole?",
      options: ["Saturn", "Jupiter", "Neptune", "Uranus"],
      answer: "Saturn",
    },
    {
      question: "Which planet has rings made of ice and rock?",
      options: ["Saturn", "Jupiter", "Uranus", "Neptune"],
      answer: "Saturn",
    },
    {
      question: "Which planet was discovered through mathematical predictions?",
      options: ["Neptune", "Uranus", "Saturn", "Mars"],
      answer: "Neptune",
    },
    {
      question: "Which planet has the largest moon in the solar system?",
      options: ["Jupiter", "Saturn", "Neptune", "Uranus"],
      answer: "Jupiter",
    },
    {
      question:
        "Which planet has methane in its atmosphere giving it a blue-green color?",
      options: ["Uranus", "Neptune", "Earth", "Saturn"],
      answer: "Uranus",
    },
  ],
};

export default function QuizPage() {
  const params = useParams();
  const topic = params?.topic || "planets";

  const questions = quizData[topic] || [];
  const total = 10;

  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState(Array(total).fill(null));
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [stars, setStars] = useState([]);
  const [quizQuestions, setQuizQuestions] = useState([]);

  useEffect(() => {
    setStars(
      [...Array(100)].map(() => ({
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: `${Math.random() * 2 + 1}px`,
        duration: `${Math.random() * 2 + 0.5}s`,
      }))
    );

    if (questions.length > 0) {
      const shuffled = questions.sort(() => 0.5 - Math.random());
      setQuizQuestions(shuffled.slice(0, total));
    }
  }, [questions]);

  const handleAnswer = (option) => {
    if (selectedOption) return;

    setSelectedOption(option);

    const updatedAnswers = [...answers];
    updatedAnswers[currentQ] = option;
    setAnswers(updatedAnswers);

    const correctAnswers = updatedAnswers.filter(
      (ans, i) => ans === quizQuestions[i]?.answer
    );
    setScore(correctAnswers.length);

    setTimeout(() => {
      setSelectedOption(null);
      if (currentQ < total - 1) {
        setCurrentQ(currentQ + 1);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  const getButtonStyle = (option) => {
    if (!selectedOption) return "hover:bg-white/20";
    if (option === quizQuestions[currentQ].answer)
      return "bg-green-500 hover:bg-green-600";
    if (
      option === selectedOption &&
      selectedOption !== quizQuestions[currentQ].answer
    )
      return "bg-red-500 hover:bg-red-600";
    return "hover:bg-white/20";
  };

  const getResultMessage = () => {
    const percent = (score / total) * 100;
    if (percent < 50) return "Poor knowledge ";
    if (percent < 80) return "Good job ";
    return "Excellent ";
  };

  return (
    <section className="relative min-h-screen bg-black text-white p-6 flex flex-col items-center">
      <div className="absolute inset-0 z-0">
        {stars.map((star, i) => (
          <span
            key={i}
            className="absolute bg-white rounded-full twinkle"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-lg w-full text-center">
        {!quizQuestions.length ? (
          <p className="text-xl">No questions available for this topic.</p>
        ) : !showResult ? (
          <>
            <h1 className="text-3xl font-bold mb-4">
              {topic.toUpperCase()} Quiz
            </h1>
            <div className="bg-blue-900 p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-semibold mb-4 ">
                {quizQuestions[currentQ].question}
              </h2>
              <div className="flex flex-col gap-4">
                {quizQuestions[currentQ].options.map((option, i) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(option)}
                    className={`py-2 cursor-pointer px-4 rounded border border-white/50 transition ${getButtonStyle(
                      option
                    )}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-2 text-sm">
              Question {currentQ + 1} of {total}
            </p>
          </>
        ) : (
          <div className="bg-blue-900 p-6 rounded-lg shadow-lg">
            <h1 className="text-3xl font-bold mb-4">Quiz Completed!</h1>
            <p className="text-xl">
              Your Score: {score} / {total}
            </p>
            <p className="mt-2 text-lg">{getResultMessage()}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 px-6 py-2 rounded-full bg-green-700 hover:bg-green-800 transition"
            >
              Retry Quiz
            </button>
          </div>
        )}
      </div>

      <style jsx global>{`
        @keyframes twinkle {
          0%,
          100% {
            opacity: 0.8;
          }
          50% {
            opacity: 0.2;
          }
        }
        .twinkle {
          animation: twinkle infinite ease-in-out alternate;
        }
      `}</style>
    </section>
  );
}
