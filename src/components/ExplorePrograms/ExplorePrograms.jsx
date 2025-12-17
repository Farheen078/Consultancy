import React from "react";
import "./ExplorePrograms.css";

import usa from "../../assets/home/usa.png";
import australia  from "../../assets/home/australia.png";
import canada from "../../assets/home/canada.png";
import japan from "../../assets/home/Japan.png";
import germany from "../../assets/home/germany.png";
import uk from "../../assets/home/uk.png";

export default function ExplorePrograms() {
  const programs = [
    {
      title: "STUDY IN AUSTRALIA",
      img: australia,
      text: "Australia offers quality education and modern learning environments.Students enjoy a safe, friendly, and multicultural lifestyle.",
      link: "/study/australia",
    },
    {
      title: "STUDY IN U.S.A",
      img: usa,
      text: "The USA provides world-class universities with global exposure.Students choose it for innovation, diversity, and opportunities.",
      link: "/study/usa",
    },
    {
      title: "STUDY IN CANADA",
      img: canada,
      text: "Canada offers high academic standards and affordable study options.Its safe cities and welcoming culture attract students worldwide.",
      link: "study/canada",
    },
    {
      title: "STUDY IN JAPAN",
      img: japan,
      text: "A land of innovation and deep cultural roots, Japan provides students with excellent education and a disciplined environment.",
      link: "study/japan",
    },
    {
      title: "STUDY IN GERMANY",
      img: germany,
      text: "Germany offers top-quality education with many low-tuition programs.Students choose it for strong innovation and career opportunities.",
      link: "/study/germany",
    },
    {
      title: "STUDY IN UK",
      img: uk,
      text: "The UK has historic universities with globally valued degrees.Students prefer it for quality learning and cultural experience.",
      link: "/study/uk",
    },
  ];

  return (
    <section className="study-wrapper">
    <div className="bg-landmarks"></div>
      <h2 className="study-title">
        Explore Study <span>Abroad Programs</span>
      </h2>

      <div className="study-container">
        {programs.map((p, i) => (
          <div className="study-card" key={i}>
            <div className="flag-wrapper">
              <img src={p.img} alt={p.title} />
            </div>

            <h4>{p.title}</h4>
            <p>{p.text}</p>

            <a href={p.link} className="learn-btn">Learn More →</a>
          </div>
        ))}
      </div>
    </section>
  );
}
