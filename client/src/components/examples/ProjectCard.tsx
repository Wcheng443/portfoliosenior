import ProjectCard from '../ProjectCard';

export default function ProjectCardExample() {
  return (
    <div className="p-8 max-w-md">
      <ProjectCard
        title="Dashboard Analytics"
        description="A modern analytics dashboard with real-time data visualization and interactive charts."
        image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop"
        tags={["React", "TypeScript", "Recharts"]}
        link="#"
        index={0}
      />
    </div>
  );
}
