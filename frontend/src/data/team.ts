export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  photo: string;
  accent: string;
  bio: string;
};

const UX_BIO =
  "My role as UX designer is to make our service usable, enjoyable and accessible on every device — the entire process of acquiring and integrating a product, including branding, usability and function. We are the ones who think about what the system should include and what it needs. As a 3D modeler, I also make sure every artifact is molded properly.";

export const TEAM: TeamMember[] = [
  { slug: "mathew", name: "Mathew", role: "UX Designer / 3D Modeler", photo: "/team/mathew.webp", accent: "#d4e62b", bio: UX_BIO },
  { slug: "keith", name: "Keith", role: "UX Designer / 3D Modeler", photo: "/team/keith.webp", accent: "#cf7fe0", bio: UX_BIO },
  {
    slug: "gilbert",
    name: "Gilbert",
    role: "Web Developer",
    photo: "/team/gilbert.webp",
    accent: "#22a7c0",
    bio: "My role is to design and develop the system and make sure it works end to end — front end and back end — following the format given by the UX designers. The system should also be secure and protected from suspicious activity.",
  },
  {
    slug: "nicole",
    name: "Nicole",
    role: "Documentation Specialist / 3D Modeler",
    photo: "/team/nicole.webp",
    accent: "#f2a0a6",
    bio: "My role as documentation specialist is to make sure the papers are all in the right format, which takes skills in editing, proofreading and grammar, multitasking and consistency. As a 3D modeler, I also make sure every artifact is molded properly.",
  },
  {
    slug: "kian",
    name: "Kian",
    role: "Android Developer",
    photo: "/team/kian.webp",
    accent: "#e84545",
    bio: "My role as Android developer is to build an app based on our website, following what the UX designers planned, and to keep the mobile app efficient, convenient and hassle-free for users.",
  },
];
