/** Title and description for every page; also the source of the sitemap (see vite.config.ts). */
export interface RouteMeta {
  title: string;
  description: string;
}

export const ROUTES: Record<string, RouteMeta> = {
  "/": {
    title: "AUV-MITB | Autonomous Underwater Vehicle Team, MIT Bengaluru",
    description: "Team AUV MIT-B designs and builds autonomous underwater vehicles at MIT Bengaluru and competes at the international RoboSub competition.",
  },
  "/about": {
    title: "About | AUV-MITB",
    description: "Who we are, why we build underwater robots, and the milestones from our founding in 2025 to RoboSub 2026.",
  },
  "/vehicles": {
    title: "Vehicles | AUV-MITB",
    description: "Hydrogen and Deuterium, our two underwater vehicles, side by side: what we built first and what changed.",
  },
  "/vehicles/deuterium": {
    title: "Deuterium | AUV-MITB",
    description: "Deuterium, our autonomous underwater vehicle for RoboSub 2026, taken apart: hull, electronics, thrusters, specification and technical design report.",
  },
  "/vehicles/deuterium/mechanical": {
    title: "Mechanical, Deuterium | AUV-MITB",
    description: "Deuterium's mechanical parts in 3D: aluminium hull, acrylic lid, toggle clamps, ballast, thruster mounts, torpedo launcher and marker dropper.",
  },
  "/vehicles/deuterium/electrical": {
    title: "Electrical, Deuterium | AUV-MITB",
    description: "Deuterium's electrical parts in 3D: batteries, speed controllers, T200 thrusters and sensors, with the hydrophones, kill switch and wiring.",
  },
  "/vehicles/deuterium/software": {
    title: "Software, Deuterium | AUV-MITB",
    description: "Deuterium's computer and depth cameras in 3D, and what runs on them: object detection, mission planning, simulation and control.",
  },
  "/vehicles/hydrogen": {
    title: "Hydrogen | AUV-MITB",
    description: "Hydrogen, our remotely operated first prototype: its systems, specification and pool footage.",
  },
  "/team": {
    title: "Team | AUV-MITB",
    description: "Meet the engineers behind AUV-MITB across mechanical, electrical, software, design and management.",
  },
  "/gallery": {
    title: "Gallery | AUV-MITB",
    description: "Pool tests, late nights in the workshop and RoboSub 2026 in California, in photos.",
  },
  "/media": {
    title: "Media | AUV-MITB",
    description: "Engineering blogs and articles from Team AUV MIT-B.",
  },
  "/sponsors": {
    title: "Sponsors | AUV-MITB",
    description: "The partners who make our vehicles possible, and how your company can sponsor Team AUV MIT-B.",
  },
  "/contact": {
    title: "Contact | AUV-MITB",
    description: "Get in touch with Team AUV MIT-B for sponsorships, collaborations or joining the team.",
  },
};

export const NOT_FOUND: RouteMeta = {
  title: "Page not found | AUV-MITB",
  description: "This page doesn't exist.",
};

/** Null for articles, which set their own title and description. */
export const routeMeta = (pathname: string): RouteMeta | null => {
  const path = pathname.replace(/\/$/, "") || "/";
  if (path.startsWith("/media/")) return null;
  return ROUTES[path] ?? NOT_FOUND;
};
