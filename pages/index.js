import Image from "next/image";
import profilePic from "../public/profile.jpg";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <h1>Hello, I'm <span style={{ color: "blue" }}>Iloka Francis</span> 👋</h1>
      <Image src={profilePic} alt="Profile Picture" width={200} height={200} className={styles.profile} />
      <p>Welcome to my portfolio website built with Next.js (Pages Router).</p>
    </div>
  );
}
