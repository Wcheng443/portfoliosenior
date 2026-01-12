import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  index: number;
}

export default function ProjectCard({ title, description, image, tags, link, index }: ProjectCardProps) {
  return (
    <Card 
      className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 group animate-fade-in-up hover:scale-[1.02] hover:border-accent/50"
      style={{ 
        animationDelay: `${index * 150}ms`,
        opacity: 0
      }}
      data-testid={`card-project-${index}`}
    >
      <div className="aspect-video overflow-hidden bg-muted">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
      </div>
      <div className="p-6 space-y-4">
        <div className="space-y-2">
          <h3 className="text-xl font-serif font-semibold" data-testid={`text-project-title-${index}`}>
            {title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-project-description-${index}`}>
            {description}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <Badge key={i} variant="secondary" className="text-xs" data-testid={`badge-tag-${index}-${i}`}>
              {tag}
            </Badge>
          ))}
        </div>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
            data-testid={`link-project-${index}`}
          >
            View Project
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
    </Card>
  );
}
