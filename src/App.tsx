import { useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

interface Card {
  suit: string;
  value: string;
}

const suits = ["♠", "♥", "♦", "♣"];
const values = [
  "A",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "J",
  "Q",
  "K",
];

const getRandomCard = (): Card => {
  const suit = suits[Math.floor(Math.random() * suits.length)];
  const value = values[Math.floor(Math.random() * values.length)];
  return { suit, value };
};

export default function Blackjack() {
  const [playerHand, setPlayerHand] = useState<Card[]>([]);
  const [dealerHand, setDealerHand] = useState<Card[]>([]);
  const [message, setMessage] = useState<string>("");
  const [darkMode, setDarkMode] = useState<boolean>(false);

  const calculateScore = (hand: Card[]): number => {
    let score = 0;
    let aces = 0;
    hand.forEach(({ value }) => {
      if (value === "A") {
        score += 11;
        aces += 1;
      } else if (["J", "Q", "K"].includes(value)) {
        score += 10;
      } else {
        score += Number(value);
      }
    });
    while (score > 21 && aces > 0) {
      score -= 10;
      aces -= 1;
    }
    return score;
  };

  const handleHit = () => {
    if (message) return; // prevent hitting after game over
    const card = getRandomCard();
    const newHand = [...playerHand, card];
    setPlayerHand(newHand);

    const score = calculateScore(newHand);
    if (score > 21) setMessage("Bust!  You lose 😢");
    else if (score === 21) setMessage("BlackJack! 🎉 Dealer's turn.");
  };

  const handleStand = () => {
    if (message) return; //prevent actions after game over

    // Dealer auto-play
    let dealer = [...dealerHand];
    while (calculateScore(dealer) < 17) {
      dealer.push(getRandomCard());
    }
    setDealerHand(dealer);

    const playerScore = calculateScore(playerHand);
    const dealerScore = calculateScore(dealer);

    if (dealerScore > 21 || playerScore > dealerScore)
      setMessage("You win! 🎉");
    else if (playerScore < dealerScore) setMessage("You lose 😢");
    else setMessage("Draw🤝");
  };

  const handleRestart = () => {
    setPlayerHand([]);
    setDealerHand([]);
    setMessage("");
  };

  return (
    <div
      className={`${
        darkMode ? "bg-gray-900 text-white" : "bg-green-800 text-white"
      } min-h-screen flex flex-col items-center justify-center p-4 transition-colors duration-500`}
    >
      {/* Dark Mode Toogle Button */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="absolute top-4 right-4 px-4 py-2 rounded bg-green-500 hover:bg-green-600 transition text-white "
      >
        {darkMode ? (
          <FaSun size={20} className="text-yellow-300" />
        ) : (
          <FaMoon size={20} className="text-gray-500" />
        )}
      </button>

      <h1 className="text-3xl font-bold mb-6">BlackJack Game</h1>

      {/* PlayerHand */}
      <div className="mb-4 w-full max-w-md">
        <h2 className="font-semibold mb-2">
          Player Hand ({calculateScore(playerHand)})
        </h2>
        <div className="flex space-x-2">
          {playerHand.map((card, i) => (
            <div
              key={i}
              className="bg-white text-black p-2 rounded shadow-lg transform transition-transform duration-300 hover:scale-110"
            >
              {card.value}
              {card.suit}
            </div>
          ))}
        </div>
      </div>

      {/* Dealer Hand */}
      <div className="mb-4 w-full max-w-md">
        <h2 className="font-semibold mb-2">
          Dealer Hand ({calculateScore(dealerHand)})
        </h2>
        <div className="flex space-x-2">
          {dealerHand.map((card, i) => (
            <div
              key={i}
              className="bg-white text-black p-2 rounded shadow-lg transform transition-transform duration-300 hover:scale-110"
            >
              {card.value}
              {card.suit}
            </div>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex space-x-2 mb-4">
        <button
          onClick={handleHit}
          className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Hit
        </button>

        <button
          onClick={handleStand}
          className="bg-yellow-500 px-4 py-2 rounded hover:bg-yellow-600 transition"
        >
          Stand
        </button>
        <button
          onClick={handleRestart}
          className="bg-red-500 px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Restart
        </button>
      </div>

      {/* Message */}
      {message && <p className="text-xl font-bold animate-pulse">{message}</p>}
    </div>
  );
}
