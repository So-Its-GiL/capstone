import Image from "next/image";

import { Reveal } from "@/components/ui/Reveal";
import { TEAM } from "@/data/team";

import styles from "./TeamSection.module.css";

export function TeamSection() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="team-title">
        <div className="container">
          <p className={styles.eyebrow}>The developers</p>
          <h1 id="team-title" className={styles.title}>
            Our <span className="accent">Team</span>
          </h1>
          <ul className={styles.cards}>
            {TEAM.map((m, i) => (
              <Reveal as="li" key={m.slug} delay={i * 70}>
                <a href={`#${m.slug}`} className={styles.card}>
                  <span className={styles.photo} style={{ background: m.accent }}>
                    <Image src={m.photo} alt={m.name} width={220} height={220} sizes="(max-width: 600px) 40vw, 180px" />
                  </span>
                  <strong>{m.name}</strong>
                  <small>{m.role}</small>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.profiles}>
        <div className={`container ${styles.list}`}>
          {TEAM.map((m, i) => (
            <article key={m.slug} id={m.slug} className={styles.profile} data-flip={i % 2 === 1}>
              <Reveal className={styles.portrait} variant="zoom">
                <Image src={m.photo} alt={m.name} width={700} height={700} sizes="(max-width: 720px) 70vw, 320px" />
              </Reveal>
              <Reveal className={styles.bio} delay={80}>
                <p className={styles.role}>{m.role}</p>
                <h2>Hi, I&apos;m {m.name}!</h2>
                <p>{m.bio}</p>
              </Reveal>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
