import { useState, useEffect, useRef } from "react";
import Loader from "../components/ui/Loader";
import { useAllPokemons } from "../hooks/usePokemon";
import { HelpCircle, CheckCircle, XCircle, RefreshCw, Eye } from "lucide-react";
import clsx from "clsx";

const ShadowPokemon = () => {
  const { data: allPokemons, isLoading } = useAllPokemons();
  const [targetPokemon, setTargetPokemon] = useState(null);
  const [guess, setGuess] = useState("");
  const [isRevealed, setIsRevealed] = useState(false);
  const [feedback, setFeedback] = useState(null); // 'correct', 'incorrect', null
  const inputRef = useRef(null);

  const selectRandomPokemon = () => {
    if (allPokemons && allPokemons.length > 0) {
      const randomIndex = Math.floor(Math.random() * allPokemons.length);
      const pokemon = allPokemons[randomIndex];
      // Extract ID from URL
      const id = pokemon.url.split("/").filter(Boolean).pop();
      setTargetPokemon({
        name: pokemon.name,
        id: id,
        sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
      });
      setIsRevealed(false);
      setFeedback(null);
      setGuess("");
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  useEffect(() => {
    if (!targetPokemon && allPokemons) {
      selectRandomPokemon();
    }
  }, [allPokemons]);

  const checkGuess = () => {
    if (!guess.trim()) return;

    if (guess.toLowerCase().trim() === targetPokemon.name) {
      setFeedback("correct");
      setIsRevealed(true);
    } else {
      setFeedback("incorrect");
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      checkGuess();
    }
  };

  if (isLoading || !targetPokemon) {
    return (
      <div className="flex justify-center items-center h-96">
        <Loader />
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto text-center space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-gray-800 font-serif">
          Who's that Pokémon?
        </h1>
        <p className="text-gray-500">Guess the Pokémon from its silhouette!</p>
      </div>

      <div className="relative h-64 flex items-center justify-center bg-white rounded-3xl shadow-lg p-8 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-50"></div>

        <img
          src={targetPokemon.sprite}
          draggable="false"
          className={clsx(
            "h-48 w-48 object-contain transition-all duration-700 relative z-10",
            isRevealed
              ? "filter-none brightness-100 drop-shadow-xl"
              : "brightness-0"
          )}
          alt="Who's that pokemon?"
        />

        {isRevealed && (
          <div className="absolute top-4 right-4 animate-bounce">
            <CheckCircle className="text-green-500 w-8 h-8" />
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            onKeyDown={handleKeyDown}
            className={clsx(
              "w-full px-6 py-4 bg-white rounded-xl shadow-sm border-2 outline-none transition-all text-lg font-semibold text-center",
              feedback === "correct"
                ? "border-green-500 text-green-600"
                : feedback === "incorrect"
                ? "border-red-500 text-red-600"
                : "border-gray-200 focus:border-blue-400"
            )}
            placeholder="Enter Pokémon name"
            disabled={isRevealed}
          />
          {feedback === "incorrect" && (
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-red-500">
              <XCircle />
            </div>
          )}
        </div>

        <div className="flex gap-4 justify-center">
          {!isRevealed ? (
            <>
              <button
                onClick={checkGuess}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <HelpCircle size={20} /> Guess
              </button>
              <button
                onClick={() => setIsRevealed(true)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
              >
                <Eye size={20} /> Give Up
              </button>
            </>
          ) : (
            <button
              onClick={selectRandomPokemon}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 animate-pulse"
            >
              <RefreshCw size={20} /> Play Again
            </button>
          )}
        </div>

        {isRevealed && (
          <h2 className="text-3xl font-bold capitalize text-gray-800 animate-fade-in">
            It's <span className="text-blue-500">{targetPokemon.name}</span>!
          </h2>
        )}
      </div>
    </div>
  );
};

export default ShadowPokemon;
