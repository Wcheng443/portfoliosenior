import ProjectCard from "./ProjectCard";

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
}

interface ProjectsSectionProps {
  projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 space-y-3">
          <h2 className="text-4xl font-serif font-bold" data-testid="text-projects-heading">
            Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            A selection of web development projects showcasing my skills in modern frameworks and design.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              {...project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
