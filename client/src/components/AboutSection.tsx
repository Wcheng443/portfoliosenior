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
    <section id="about" className="py-24 px-6 bg-gradient-to-br from-secondary/20 via-transparent to-primary/10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6 animate-slide-in-left" style={{ opacity: 0 }}>
            <h2 className="text-4xl font-serif font-bold" data-testid="text-about-heading">
              About Me
            </h2>
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p data-testid="text-about-bio-1">
                I'm a high school senior with a passion for creating things on the web. What started as curiosity about how websites work has grown into a genuine love for coding.
              </p>
              <p data-testid="text-about-bio-2">
                I enjoy the challenge of turning ideas into functional, well-designed websites. Every project is an opportunity to learn something new and push my skills further.
              </p>
              <p data-testid="text-about-bio-3">
                When I'm not coding, you can find me exploring new technologies and working on personal projects that help me grow as a developer.
              </p>
            </div>
          </div>

          <div className="space-y-8 animate-slide-in-right" style={{ opacity: 0, animationDelay: '0.2s' }}>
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
