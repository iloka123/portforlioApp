import ProjectCard from "../components/ProjectCard";
import project1 from "../public/project1.png";

export default function Projects() {
  const projects = [
    { id: 1, title: "Inventory App", tech: "React, Node.js", image: project1 },
    { id: 2, title: "Estate Management System", tech: "Next.js, MongoDB", image: project1 },
    { id: 3, title: "Shortlet Booking Website", tech: "Next.js, Tailwind CSS", image: project1 },
  ];

  return (
    <div>
      <h1>My Projects</h1>
      {projects.map((p) => (
        <ProjectCard key={p.id} title={p.title} tech={p.tech} image={p.image} />
      ))}
    </div>
  );
}
