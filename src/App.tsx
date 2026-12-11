import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { RootLayout } from "./components/layout/RootLayout";
import { HomePage } from "./Pages/HomePage";
import { ItemShopPage } from "./Pages/ItemShopPage";
import { HobbiesHousePage } from "./Pages/HobbiesHousePage";
import { ContactLabPage } from "./Pages/ContactLabPage";
import { AIAgentsPage } from "./Pages/AIAgentsPage";
import { CookingPage } from "./Pages/CookingPage";
import { GymmingPage } from "./Pages/GymmingPage";
import { ReligiousEducationPage } from "./Pages/ReligiousEducationPage";
import { AboutPage } from "./Pages/AboutPage";
import { ContentDetailPage } from "./Pages/ContentDetailPage";

function App() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#09090b] flex items-center justify-center font-pixel text-xs text-emerald-400">
          LOADING WFHUBBY TOWN...
        </div>
      }
    >
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ItemShopPage />} />
          <Route path="/hobbies" element={<HobbiesHousePage />} />
          <Route path="/contact" element={<ContactLabPage />} />
          <Route path="/ai-agents" element={<AIAgentsPage />} />
          <Route path="/cooking" element={<CookingPage />} />
          <Route path="/gymming" element={<GymmingPage />} />
          <Route path="/religious-education" element={<ReligiousEducationPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/:category/:slug" element={<ContentDetailPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
