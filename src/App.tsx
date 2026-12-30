import { CinematicPolishLayer } from './components/CinematicPolishLayer';
import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { HeroScrollScrub } from "./components/HeroScrollScrub";
import { ProgramsSection } from "./components/ProgramsSection";
import { AnatomySelector } from "./components/AnatomySelector";
import { FacilityTour } from "./components/FacilityTour";
import { ClassScheduleBooking } from "./components/ClassScheduleBooking";
import { ResultsCarousel } from "./components/ResultsCarousel";
import { CoachesSection } from "./components/CoachesSection";
import { MacroCalculator } from "./components/MacroCalculator";
import { MembershipCheckout } from "./components/MembershipCheckout";
import { TrialFooter } from "./components/TrialFooter";
import { HubReturnPill } from "./components/HubReturnPill";

export function App() {
  const [disciplineFilter, setDisciplineFilter] = useState<string>("All");
  const [attachedProtocol, setAttachedProtocol] = useState<string>("");

  const handleBookDiscipline = (discipline: string) => {
    setDisciplineFilter(discipline);
    document.getElementById("schedule")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendProtocol = (summary: string) => {
    setAttachedProtocol(summary);
    document.getElementById("trial")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1C1B19]">
      <CinematicPolishLayer />
      <Navbar />
        <HubReturnPill />
      <main>
        <HeroScrollScrub />
        <ProgramsSection onBookDiscipline={handleBookDiscipline} />
        <AnatomySelector onBookDiscipline={handleBookDiscipline} />
        <FacilityTour />
        <ClassScheduleBooking
          externalDisciplineFilter={disciplineFilter}
          onClearExternalFilter={() => setDisciplineFilter("All")}
        />
        <ResultsCarousel />
        <CoachesSection />
        <MacroCalculator onSendProtocol={handleSendProtocol} />
        <MembershipCheckout />
        <TrialFooter attachedProtocol={attachedProtocol} />
      </main>
    </div>
  );
}

export default App;
