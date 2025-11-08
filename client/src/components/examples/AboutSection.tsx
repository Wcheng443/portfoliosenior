import AboutSection from '../AboutSection';

export default function AboutSectionExample() {
  const mockSkills = [
    { name: "React", category: "Frontend" },
    { name: "TypeScript", category: "Frontend" },
    { name: "Tailwind CSS", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "Express", category: "Backend" },
    { name: "Git", category: "Tools" },
    { name: "VS Code", category: "Tools" },
  ];

  return <AboutSection skills={mockSkills} />;
}
