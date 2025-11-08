import { Badge } from "@/components/ui/badge";

interface Skill {
  name: string;
  category: string;
}

interface AboutSectionProps {
  skills: Skill[];
}

export default function AboutSection({ skills }: AboutSectionProps) {
  const skillsByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill.name);
    return acc;
  }, {} as Record<string, string[]>);

  return (
    <section id="about" className="py-24 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h2 className="text-4xl font-serif font-bold" data-testid="text-about-heading">
              About Me
            </h2>
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p data-testid="text-about-bio-1">
                High school senior studying web development.
              </p>
              <p data-testid="text-about-bio-2">
                Focused on building clean, functional websites with attention to detail.
              </p>
              <p data-testid="text-about-bio-3">
                Always learning, always improving.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-2xl font-serif font-semibold" data-testid="text-skills-heading">
              Skills & Technologies
            </h3>
            <div className="space-y-6">
              {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
                <div key={category} className="space-y-3">
                  <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                    {category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {categorySkills.map((skill, index) => (
                      <Badge 
                        key={index} 
                        variant="secondary"
                        data-testid={`badge-skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
