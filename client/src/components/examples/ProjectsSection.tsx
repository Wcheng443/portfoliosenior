import ProjectsSection from '../ProjectsSection';

export default function ProjectsSectionExample() {
  const mockProjects = [
    {
      title: "Analytics Dashboard",
      description: "Interactive dashboard for data visualization",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      tags: ["React", "D3.js", "TypeScript"],
    },
    {
      title: "E-commerce Platform",
      description: "Full-stack online shopping experience",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop",
      tags: ["Next.js", "Stripe", "Tailwind"],
    },
  ];

  return <ProjectsSection projects={mockProjects} />;
}
