import { useState } from 'react';
import { DRINKS } from './data/drinks';
import { uk } from './i18n/uk';
import { CanScene } from './components/three/CanScene';
import { Header } from './components/ui/Header';
import { DrinkInfoPanel } from './components/ui/DrinkInfoPanel';
import { FlavorSidebar } from './components/ui/FlavorSidebar';

export function App() {
  const [activeId, setActiveId] = useState(DRINKS[0].id);
  const [autoRotate, setAutoRotate] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);

  const activeDrink = DRINKS.find((d) => d.id === activeId) ?? DRINKS[0];

  return (
    <div
      className="relative flex min-h-svh flex-col overflow-x-hidden bg-[#05070d] text-white transition-all duration-700 lg:h-screen lg:overflow-hidden"
      style={{
        backgroundImage: activeDrink.theme.bgGradient,
      }}
    >
      {/* Subtle studio grid texture */}
      <div className="studio-grid pointer-events-none fixed inset-0 z-0 opacity-60" />

      <Header
        accentColor={activeDrink.theme.accentColor}
        secondaryColor={activeDrink.theme.secondaryColor}
        autoRotate={autoRotate}
        onToggleAutoRotate={() => setAutoRotate((prev) => !prev)}
        onResetView={() => setResetSignal((prev) => prev + 1)}
      />

      {/* Hover-reveal left drawer for all flavors */}
      <FlavorSidebar
        drinks={DRINKS}
        activeId={activeDrink.id}
        onSelect={setActiveId}
      />

      {/* Clean 2-Column 100vh Showcase Layout */}
      <main className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 px-6 py-6 sm:px-12 lg:min-h-0 lg:grid-cols-12 lg:gap-10 lg:px-16">
        {/* Left column: DrinkInfoPanel */}
        <section className="order-2 lg:order-1 lg:col-span-6">
          <DrinkInfoPanel drink={activeDrink} />
        </section>

        {/* Right column: Interactive 3D CanScene */}
        <section className="order-1 flex h-full min-h-[380px] items-center justify-center lg:order-2 lg:col-span-6">
          <CanScene
            drink={activeDrink}
            autoRotate={autoRotate}
            resetSignal={resetSignal}
            dragHint={uk.scene.dragHint}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
