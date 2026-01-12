import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import AboutSection from "@/components/AboutSection";
import CFUSSection from "@/components/CFUSSection";
import JuniorPortfolioSection from "@/components/JuniorPortfolioSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

import dashboardImg from "@assets/generated_images/Abstract_geometric_pattern_20c81707.png";
import ecommerceImg from "@assets/generated_images/Gradient_mesh_design_c5f9272c.png";
import chatImg from "@assets/generated_images/Floating_geometric_shapes_6075ef88.png";
import taskImg from "@assets/generated_images/Abstract_wave_pattern_2db8274c.png";
import devToolImg from "@assets/generated_images/Grid_with_glowing_nodes_e22b4efd.png";
import weatherImg from "@assets/generated_images/Overlapping_circles_gradient_11a76527.png";
import lovedPetsImg from "@assets/generated_images/pet_adoption_project_image.png";

export default function Home() {
  const projects = [
    {
      title: "Loved Pets",
      description: "A pet adoption prototype application.",
      image: lovedPetsImg,
      tags: ["HTML", "CSS", "JavaScript"],
      link: "https://loved-pets-prototype--ohi42043.replit.app/",
    },
    {
      title: "Project Title",
      description: "Insert project description here.",
      image: dashboardImg,
      tags: ["HTML", "CSS", "Python"],
    },
    {
      title: "Project Title",
      description: "Insert project description here.",
      image: ecommerceImg,
      tags: ["HTML", "CSS"],
    },
    {
      title: "Project Title",
      description: "Insert project description here.",
      image: taskImg,
      tags: ["HTML", "CSS", "JavaScript"],
    },
    {
      title: "Project Title",
      description: "Insert project description here.",
      image: devToolImg,
      tags: ["Python", "HTML", "CSS"],
    },
    {
      title: "Project Title",
      description: "Insert project description here.",
      image: weatherImg,
      tags: ["HTML", "CSS", "Python"],
    },
  ];

  const skills = [
    { name: "HTML", category: "Frontend" },
    { name: "CSS", category: "Frontend" },
    { name: "JavaScript", category: "Frontend" },
    { name: "Python", category: "Backend" },
    { name: "Git", category: "Tools" },
    { name: "GitHub", category: "Tools" },
    { name: "VS Code", category: "Tools" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <ProjectsSection projects={projects} />
        <AboutSection skills={skills} />
        <CFUSSection />
        <JuniorPortfolioSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
