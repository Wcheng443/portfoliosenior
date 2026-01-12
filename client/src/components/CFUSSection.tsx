import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CFUSProject {
  title: string;
  description: string;
  tags: string[];
}

const cfusProjects: CFUSProject[] = [
  {
    title: "Project Title",
    description: "Description of your CFUS project here.",
    tags: ["HTML", "CSS"],
  },
  {
    title: "Project Title",
    description: "Description of your CFUS project here.",
    tags: ["Python"],
  },
  {
    title: "Project Title",
    description: "Description of your CFUS project here.",
    tags: ["JavaScript"],
  },
];

export default function CFUSSection() {
  return (
    <section id="cfus" className="py-24 px-6 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 space-y-3 animate-slide-in-left" style={{ opacity: 0 }}>
          <h2 className="text-4xl font-serif font-bold" data-testid="text-cfus-heading">
            CFUS
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Work and projects from CFUS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cfusProjects.map((project, index) => (
            <Card 
              key={index}
              className="p-6 space-y-4 animate-fade-in-up hover-elevate active-elevate-2 transition-all duration-300 hover:scale-[1.02] border-l-4 border-l-primary"
              style={{ opacity: 0, animationDelay: `${index * 150}ms` }}
              data-testid={`card-cfus-${index}`}
            >
              <h3 className="text-xl font-serif font-semibold" data-testid={`text-cfus-title-${index}`}>
                {project.title}
              </h3>
              <p className="text-foreground/70 leading-relaxed text-sm" data-testid={`text-cfus-description-${index}`}>
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
