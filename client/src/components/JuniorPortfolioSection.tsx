import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

export default function JuniorPortfolioSection() {
  return (
    <section id="junior-portfolio" className="py-24 px-6 bg-gradient-to-t from-accent/10 via-transparent to-transparent">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4 animate-fade-in-up" style={{ opacity: 0 }}>
          <h2 className="text-4xl font-serif font-bold" data-testid="text-junior-portfolio-heading">
            Junior Portfolio
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Take a look at the work I created during my junior year, showcasing my growth and earlier projects.
          </p>
        </div>

        <div className="animate-fade-in-up" style={{ opacity: 0, animationDelay: '0.3s' }}>
          <Button 
            variant="default" 
            size="lg"
            className="gap-2"
            data-testid="button-view-junior-portfolio"
            asChild
          >
            <a href="https://profoliocheng.replit.app/" target="_blank" rel="noopener noreferrer">
              View Junior Portfolio
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
