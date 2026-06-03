import PoliticalHero from "../Components/Politicalhero";
import Principles from "../Components/Principles";
import EducationalLegacy from "../Components/Book";
import CommunityWelfare from "../Components/Communitywelfare";
import PublicLeadership from "../Components/Publicleadership";
import CulturalSection from "../Components/CulturalSection";
import Temple from "../Components/Temple";
import Milestones from "../Components/Milestone";
import Awards from "../Components/Awards";
import Impact from "../Components/Stats";
import Testimonials from "../Components/Testimonial";

const Politicalpage = () => {
  return (
    <>
      <section id="PoliticalHero">
        <PoliticalHero />
      </section>

      <section id="Principles">
        <Principles />
      </section>

      <section id="EducationalLegacy">
        <EducationalLegacy />
      </section>

      <section id="CommunityWelfare">
        <CommunityWelfare />
      </section>

      <section id="PublicLeadership">
        <PublicLeadership />
      </section>

      <section id="CulturalSection">
        <CulturalSection />
      </section>

      <section id="Temple">
        <Temple />
      </section>

      <section id="Awards">
        <Awards />
      </section>

      <section id="Milestones">
        <Milestones />
      </section>

      <section id="Impact">
        <Impact />
      </section>

      <section id="Testimonials">
        <Testimonials />
      </section>
    </>
  );
};

export default Politicalpage;
