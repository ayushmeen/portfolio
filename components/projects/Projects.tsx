import { Section, SectionHeading } from "@/components/ui/Section";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import FeaturedCaseStudy from "./FeaturedCaseStudy";

export default function Projects() {
  return (
    <Section id="projects" labelledBy="projects-heading">
      <div className="container-x">
        <SectionHeading
          index="03"
          label="Selected Work"
          title="Selected Projects"
          headingId="projects-heading"
          intro="Four representative systems — each one a different answer to the question of how intelligence should behave inside software."
        />

        <div className="space-y-28 md:space-y-36">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} flip={i % 2 === 1} />
          ))}
        </div>
      </div>

      <FeaturedCaseStudy />
    </Section>
  );
}
