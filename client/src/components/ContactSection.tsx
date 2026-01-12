import { Mail, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ContactLink {
  icon: React.ReactNode;
  label: string;
  href: string;
  testId: string;
}

export default function ContactSection() {
  const contactLinks: ContactLink[] = [
    {
      icon: <Mail className="h-5 w-5" />,
      label: "Email",
      href: "mailto:william.cheng@example.com",
      testId: "link-email",
    },
    {
      icon: <Github className="h-5 w-5" />,
      label: "GitHub",
      href: "https://github.com",
      testId: "link-github",
    },
    {
      icon: <Linkedin className="h-5 w-5" />,
      label: "LinkedIn",
      href: "https://linkedin.com",
      testId: "link-linkedin",
    },
  ];

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <div className="space-y-4 animate-fade-in-up" style={{ opacity: 0 }}>
          <h2 className="text-4xl font-serif font-bold" data-testid="text-contact-heading">
            Let's Connect
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Feel free to reach out if you'd like to collaborate or just say hello.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up" style={{ opacity: 0, animationDelay: '0.3s' }}>
          {contactLinks.map((link) => (
            <Button
              key={link.testId}
              variant="outline"
              size="lg"
              asChild
              className="gap-2"
            >
              <a
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                data-testid={link.testId}
              >
                {link.icon}
                {link.label}
              </a>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
