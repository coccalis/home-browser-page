import Hero from "./components/Hero";
import QuickLinks from "./components/QuickLinks";
import { FaChevronDown } from "react-icons/fa6";
import Todos from "./components/Todos";
import Notes from "./components/Notes";
import Countdown from "./components/Countdown";
import { useWeather } from "./hooks/useWeather";
import Weather from "./components/Weather";
import Sports from "./components/Sports";

function App() {
  const weather = useWeather();

  return (
    <>
      <div className="min-h-screen px-6 py-8 font-sans text-cafe-ink">
        <div className="mx-auto flex max-w-6xl flex-col gap-4">
          <header className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 py-8">
            <div className="w-full max-w-4xl">
              <Hero>
                <Weather {...weather} />
              </Hero>
            </div>

            <div className="flex max-w-4xl flex-wrap justify-center gap-3">
              <QuickLinks />
            </div>

            <a
              href="#cards"
              aria-label="Scroll to cards"
              className="mt-6 text-cafe-muted transition hover:text-cafe-accent"
            >
              <FaChevronDown size={28} className="animate-bounce" />
            </a>
          </header>
          <main className="mt-02 grid gap-4 px-6 pb-20 pt-8 lg:grid-cols-2">
            <div className="flex flex-col gap-4 lg:row-span-3 lg:grid lg:grid-rows-subgrid">
              <Todos />
              <Notes />
              <Countdown />
            </div>
            <div className="flex flex-col gap-4 lg:row-span-3 lg:grid lg:grid-rows-subgrid">
              {" "}
              <Sports />
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

export default App;
