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
      title: "Data Visualization Dashboard",
      description: "Interactive dashboard displaying data trends and statistics with dynamic charts. Built using HTML, CSS for styling, and Python for data processing.",
      image: dashboardImg,
      tags: ["HTML", "CSS", "Python", "Flask"],
    },
    {
      title: "Personal Website",
      description: "Responsive personal website with clean design and smooth animations. Hand-coded with HTML and CSS, focusing on semantic markup and accessibility.",
      image: ecommerceImg,
      tags: ["HTML", "CSS", "Responsive Design"],
    },
    {
      title: "Form Validation System",
      description: "Interactive form with custom validation and user feedback. Built with HTML forms, CSS styling, and Python backend for processing submissions.",
      image: chatImg,
      tags: ["HTML", "CSS", "Python", "Form Handling"],
    },
    {
      title: "Task List Application",
      description: "Simple task management interface for organizing daily activities. Features local storage and clean UI built with HTML, CSS, and vanilla JavaScript.",
      image: taskImg,
      tags: ["HTML", "CSS", "JavaScript", "Local Storage"],
    },
    {
      title: "Python Web Scraper",
      description: "Web scraping tool that collects and displays data from websites. Utilizes Python libraries with a clean HTML/CSS frontend interface.",
      image: devToolImg,
      tags: ["Python", "HTML", "CSS", "BeautifulSoup"],
    },
    {
      title: "Weather Information Page",
      description: "Weather display page that fetches and shows forecast data. Built with HTML/CSS frontend and Python backend for API integration.",
      image: weatherImg,
      tags: ["HTML", "CSS", "Python", "APIs"],
    },
  ];

  const skills = [
    { name: "HTML5", category: "Frontend" },
    { name: "CSS3", category: "Frontend" },
    { name: "JavaScript", category: "Frontend" },
    { name: "Responsive Design", category: "Frontend" },
    { name: "Flexbox & Grid", category: "Frontend" },
    { name: "Python", category: "Backend" },
    { name: "Flask", category: "Backend" },
    { name: "Data Processing", category: "Backend" },
    { name: "Git", category: "Tools" },
    { name: "GitHub", category: "Tools" },
    { name: "VS Code", category: "Tools" },
    { name: "Chrome DevTools", category: "Tools" },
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
