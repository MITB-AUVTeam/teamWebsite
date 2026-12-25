import mit from "@/assets/partners/mit.webp";
import ansys from "@/assets/partners/ansys.webp";
import dassault from "@/assets/partners/dassault-systemes.webp";
import vicharak from "@/assets/partners/vicharak.webp";
import wisdom from "@/assets/partners/wisdom-technologies.webp";
import onlyscrews from "@/assets/partners/onlyscrews.webp";

export interface Partner {
  name: string;
  logo: string;
  /** Optical sizing, so very different logos carry the same weight. */
  logoClass: string;
  role: string;
  description: string;
  href: string;
}

export const partners: Partner[] = [
  {
    name: "Manipal Institute of Technology, Bengaluru",
    logo: mit,
    logoClass: "h-20 w-auto",
    role: "Institutional partner",
    description: "Our home and primary backer: a dedicated workshop and instruments, funding for critical parts, faculty mentorship and introductions to industry.",
    href: "https://www.manipal.edu/mu/campuses/mahe-bengaluru/academics/institution-list/mit-blr.html",
  },
  {
    name: "Ansys",
    logo: ansys,
    logoClass: "h-9 w-auto",
    role: "Simulation software",
    description: "Simulation of fluid dynamics, mechanical stress and structural integrity, before anything goes in the water.",
    href: "https://www.ansys.com/en-in",
  },
  {
    name: "Dassault Systèmes",
    logo: dassault,
    logoClass: "h-10 w-auto",
    role: "CAD software",
    description: "SolidWorks, for mechanical design, assembly, and precise models of our custom 3D-printed parts.",
    href: "https://www.solidworks.com/product/students",
  },
  {
    name: "Vicharak",
    logo: vicharak,
    // White artwork, inked for paper
    logoClass: "h-16 w-auto invert",
    role: "Compute hardware",
    description: "Shrike Lite boards, an RP2040 microcontroller paired with an FPGA, for navigation and real-time sensor processing.",
    href: "https://vicharak.in/",
  },
  {
    name: "Wisdom Technologies",
    logo: wisdom,
    logoClass: "h-16 w-auto",
    role: "Hull fabrication",
    description: "Fabricated our custom aluminium pressure hull, the watertight enclosure around the electronics.",
    href: "https://in.linkedin.com/company/wisdom-technologies-pvt-ltd",
  },
  {
    name: "OnlyScrews",
    logo: onlyscrews,
    logoClass: "h-8 w-auto",
    role: "Fasteners",
    description: "Store credit and a team discount on the screws, nuts, washers and other fasteners our vehicles are built with.",
    href: "https://onlyscrews.in/",
  },
];
