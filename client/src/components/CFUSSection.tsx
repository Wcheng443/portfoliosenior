import { Card } from "@/components/ui/card";

export default function CFUSSection() {
  return (
    <section id="cfus" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 space-y-3 animate-slide-in-left" style={{ opacity: 0 }}>
          <h2 className="text-4xl font-serif font-bold" data-testid="text-cfus-heading">
            CFUS
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            My involvement with the Computer Science and Future Studies program.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="p-8 space-y-4 animate-fade-in-up" style={{ opacity: 0, animationDelay: '0.2s' }}>
            <h3 className="text-2xl font-serif font-semibold" data-testid="text-cfus-role">
              Member
            </h3>
            <p className="text-foreground/80 leading-relaxed" data-testid="text-cfus-description">
              Active participant in CFUS activities, collaborating with peers on technology projects and learning opportunities.
            </p>
          </Card>

          <Card className="p-8 space-y-4 animate-fade-in-up" style={{ opacity: 0, animationDelay: '0.4s' }}>
            <h3 className="text-2xl font-serif font-semibold" data-testid="text-cfus-involvement">
              Projects & Activities
            </h3>
            <p className="text-foreground/80 leading-relaxed" data-testid="text-cfus-involvement-description">
              Contributing to group projects and participating in workshops focused on computer science and emerging technologies.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
