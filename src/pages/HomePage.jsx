import ProfileCard from "../components/home/ProfileCard";
import SkillsCard from "../components/home/SkillsCard";
import ExperienceCard from "../components/home/ExperienceCard";
import EducationCard from "../components/home/EducationCard";
import CertificationsCard from "../components/home/CertificationsCard";
import FeaturedProjects from "../components/home/FeaturedProjects";

export default function HomePage() {
  return (
    <div className="grid grow grid-cols-1 gap-4 md:gap-6 lg:grid-cols-12 lg:items-start">
      <div className="min-h-[300px] lg:col-span-7 lg:self-start">
        <ProfileCard />
      </div>

      <div className="lg:col-span-5 lg:self-start">
        <SkillsCard />
      </div>

      <div className="lg:col-span-7">
        <ExperienceCard />
      </div>

      <div className="flex flex-col gap-4 lg:col-span-5 lg:self-start md:gap-6">
        <EducationCard />
        <CertificationsCard />
      </div>

      <div className="lg:col-span-12">
        <FeaturedProjects />
      </div>
    </div>
  );
}
