import Image from "next/image";

export default function ProjectCard({ title, tech, image }) {
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "15px", marginBottom: "20px" }}>
      <Image src={image} alt={title} width={400} height={200} style={{ borderRadius: "10px" }} />
      <h3>{title}</h3>
      <p><em>{tech}</em></p>
    </div>
  );
}
