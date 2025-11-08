import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

import dashboardImg from "@assets/generated_images/Dashboard_app_mockup_de309cfe.png";
import ecommerceImg from "@assets/generated_images/E-commerce_site_mockup_eb8f4735.png";
import chatImg from "@assets/generated_images/Chat_app_mockup_7c010d06.png";
import taskImg from "@assets/generated_images/Task_manager_mockup_cb8c6763.png";
import devToolImg from "@assets/generated_images/Developer_tool_mockup_eeeae35b.png";
import weatherImg from "@assets/generated_images/Weather_app_mockup_1cffa115.png";

export default function Home() {
  const projects = [
    {
      title: "Analytics Dashboard",
      description: "A comprehensive dashboard for visualizing data trends with interactive charts and real-time updates. Built with modern React patterns and responsive design.",
      image: dashboardImg,
      tags: ["React", "TypeScript", "Recharts", "Tailwind"],
    },
    {
      title: "E-commerce Platform",
      description: "Full-featured online shopping platform with product catalog, cart functionality, and checkout flow. Focuses on user experience and performance.",
      image: ecommerceImg,
      tags: ["Next.js", "React", "Stripe", "CSS"],
    },
    {
      title: "Chat Application",
      description: "Real-time messaging app with user authentication, group chats, and message history. Emphasizes clean UI and smooth interactions.",
      image: chatImg,
      tags: ["React", "WebSocket", "Node.js", "Express"],
    },
    {
      title: "Task Manager",
      description: "Kanban-style task management tool for organizing projects and tracking progress. Features drag-and-drop and task prioritization.",
      image: taskImg,
      tags: ["React", "DnD Kit", "LocalStorage", "Tailwind"],
    },
    {
      title: "Code Snippet Manager",
      description: "Developer tool for saving and organizing code snippets with syntax highlighting and search functionality. Built for productivity.",
      image: devToolImg,
      tags: ["React", "Monaco Editor", "IndexedDB"],
    },
    {
      title: "Weather Dashboard",
      description: "Beautiful weather forecast application with location search, detailed forecasts, and weather visualizations using third-party APIs.",
      image: weatherImg,
      tags: ["React", "Weather API", "Charts", "Geolocation"],
    },
  ];

  const skills = [
    { name: "HTML5", category: "Frontend" },
    { name: "CSS3", category: "Frontend" },
    { name: "JavaScript", category: "Frontend" },
    { name: "TypeScript", category: "Frontend" },
    { name: "React", category: "Frontend" },
    { name: "Tailwind CSS", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "Express", category: "Backend" },
    { name: "REST APIs", category: "Backend" },
    { name: "Git", category: "Tools" },
    { name: "GitHub", category: "Tools" },
    { name: "VS Code", category: "Tools" },
    { name: "Figma", category: "Design" },
    { name: "Responsive Design", category: "Design" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <ProjectsSection projects={projects} />
        <AboutSection skills={skills} />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
