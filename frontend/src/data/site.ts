export const SITE = {
  name: "Old Train Museum",
  shortName: "Old Train",
  city: "San Fernando, Pampanga",
  description:
    "Explore the San Fernando Train Station museum in 3D and Augmented Reality — artifacts, dioramas, paintings, history and more.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://capstone.tolenuva.com",
  appDownloadUrl: "https://drive.google.com/file/d/1fuhLtNVjlXRBiBclgXeMTSdR11c115Uv/view?usp=sharing",
  videoEmbedUrl: "https://www.youtube-nocookie.com/embed/93t-Is16zMU",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15413.531829287025!2d120.6866521!3d15.0269198!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x74fe540bf8de4980!2sSan%20Fernando%20Train%20Station!5e0!3m2!1sen!2sph!4v1660553559214!5m2!1sen!2sph",
} as const;

export type NavItem = { href: string; label: string };

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/history", label: "History" },
  { href: "/models/diorama", label: "3D Models" },
  { href: "/exhibit", label: "Exhibit" },
  { href: "/quiz", label: "Quiz" },
  { href: "/feedback", label: "Feedback" },
];

export const FOOTER_COLUMNS: { title: string; items: { label: string; value?: string; href?: string }[] }[] = [
  {
    title: "Museum",
    items: [
      { label: "Old Train Station" },
      { label: "Station code", value: "SFN" },
      { label: "Opened", value: "February 23, 1892" },
      { label: "Closed", value: "1988 (old station)" },
    ],
  },
  {
    title: "Contact",
    items: [
      { label: "(045) 961 5684", href: "tel:+63459615684" },
      { label: "0922 952 6442", href: "tel:+639229526442" },
      { label: "ctipo.csfp@gmail.com", href: "mailto:ctipo.csfp@gmail.com" },
    ],
  },
  {
    title: "Information",
    items: [
      { label: "Owned by", value: "Philippine National Railways" },
      { label: "Operated by", value: "Philippine National Railways" },
      { label: "Former", value: "North Main Line" },
    ],
  },
  {
    title: "Explore",
    items: [
      { label: "History", href: "/history" },
      { label: "Quiz", href: "/quiz" },
      { label: "Feedback", href: "/feedback" },
      { label: "Developers", href: "/team" },
    ],
  },
];

export const ADDRESS = "San Fernando, Pampanga, Philippines";

export const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/CSFP.CIO", icon: "facebook" },
  { label: "X / Twitter", href: "https://twitter.com/InfoCSFP", icon: "twitter" },
  { label: "City of San Fernando website", href: "https://cityofsanfernando.gov.ph/", icon: "web" },
] as const;
