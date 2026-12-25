// The team directory. `photo` is a file name in src/assets/portraits, or null for initials.

export interface Member {
  name: string;
  role: string;
  /** Department and, for students, graduating year. */
  department: string;
  photo: string | null;
  linkedin?: string;
  github?: string;
  email?: string;
}

const portraits = import.meta.glob<string>("../assets/portraits/*.webp", { eager: true, import: "default" });
export const portraitOf = (m: Member) => (m.photo ? portraits[`../assets/portraits/${m.photo}.webp`] : undefined);

export interface TeamGroup {
  slug: string;
  title: string;
  members: Member[];
}

export const team: TeamGroup[] = [
  {
    slug: "faculty-advisors",
    title: "Faculty advisors",
    members: [
      {
        name: "Dr. Manasa Kongot",
        role: "Assistant Director - MSP",
        department: "School of Basic Sciences, Humanities and Management (MIT-BLR)",
        photo: "manasa",
        linkedin: "https://www.linkedin.com/in/manasa-kongot-901715178/",
        email: "manasakongot@gmail.com",
      },
      {
        name: "Dr. Ujjwal Verma",
        role: "Faculty Advisor",
        department: "Electronics & Communication Engineering Dept (MIT-M)",
        photo: "ujwal",
        linkedin: "https://www.linkedin.com/in/ujjwalverma/",
        email: "ujjwal.verma@manipal.edu",
      },
    ],
  },
  {
    slug: "founding-team-team-advisors-and-mentor",
    title: "Founders and mentor",
    members: [
      {
        name: "Animesh Mishra",
        role: "Team Advisor",
        department: "Computer Science Engineering ’27",
        photo: null,
        linkedin: "https://www.linkedin.com/in/animesh-mishra-79028a231/",
        github: "https://github.com/AnimeshM21",
      },
      {
        name: "Arunava Maiti",
        role: "Team Advisor",
        department: "Electronics and Communication Engineering ’27",
        photo: "arunava",
        linkedin: "https://www.linkedin.com/in/arunava-maiti/",
        github: "https://github.com/arunavamaiti19",
      },
      {
        name: "Azad Roy",
        role: "Team Advisor",
        department: "Electronics and Communication Engineering ’27",
        photo: "azad",
        linkedin: "https://www.linkedin.com/in/azad-roy-43329b376",
        github: "https://github.com/Luke5273",
      },
      {
        name: "Pritha Jaipal",
        role: "Project Mentor",
        department: "Electronics and Communication Engineering ’25",
        photo: "pritha",
        linkedin: "https://www.linkedin.com/in/pritha-jaipal-058b85187/",
        email: "prithajaipal@gmail.com",
      },
    ],
  },
  {
    slug: "current-leadership",
    title: "Leadership",
    members: [
      {
        name: "Siddharth P S",
        role: "Team Lead",
        department: "Electronics and Communication Engineering ’28",
        photo: "siddarth",
        linkedin: "https://www.linkedin.com/in/siddharth-ps-27ba76350/",
        github: "https://github.com/siddharthps2005",
      },
      {
        name: "Chatur Vasireddy",
        role: "Technical Lead / Mechanical Subsystem Lead",
        department: "Electronics and Communication Engineering ’28",
        photo: "chatur",
        linkedin: "https://www.linkedin.com/in/chatur-vasireddy-4845621a5/",
        github: "https://github.com/ChaturVasireddy",
      },
      {
        name: "Adwait Bhardwaj",
        role: "Technical Lead",
        department: "Computer Science Engineering ’28",
        photo: "adwait",
        linkedin: "https://www.linkedin.com/in/adwaitbhardwaj",
        github: "https://github.com/vt-abt",
      },
    ],
  },
  {
    slug: "mechanical",
    title: "Mechanical",
    members: [
      {
        name: "Kshithij Jaitly",
        role: "Mechanical Subsystem Member",
        department: "Electronics and Communication Engineering ’29",
        photo: "kshitij",
        linkedin: "https://www.linkedin.com/in/kshithij-jaitly-84237b376",
        github: "https://github.com/kshithij-j",
      },
      {
        name: "Kanishk T R Babu",
        role: "Mechanical Subsystem Member",
        department: "Electronics and Communication Engineering ’29",
        photo: "kanishk",
        linkedin: "https://www.linkedin.com/in/kanishk-tr/",
        github: "https://github.com/K-anishk",
      },
      {
        name: "Shaurya Veer Singh",
        role: "Mechanical Subsystem Member",
        department: "Computer Science Engineering ’29",
        photo: "shaurya",
        linkedin: "https://www.linkedin.com/in/shaurya-veer-singh-23255b356/",
        github: "https://github.com/ShauryaVS-bit",
      },
    ],
  },
  {
    slug: "electrical",
    title: "Electrical",
    members: [
      {
        name: "Serah Saju Jacob",
        role: "Electrical Subsystem Member",
        department: "Electronics and Communication Engineering ’28",
        photo: "serah",
        linkedin: "https://www.linkedin.com/in/serah-jacob-08a4bb33a",
        github: "https://github.com/soeoroah",
      },
      {
        name: "Aryan Sharma",
        role: "Electrical Subsystem Member",
        department: "Electronics and Communication Engineering ’29",
        photo: "aryan",
        linkedin: "https://www.linkedin.com/in/aryan-sharma101106",
        github: "https://github.com/Aryan-061",
      },
      {
        name: "Kopal Agrawal",
        role: "Electrical Subsystem Member",
        department: "Electronics and Communication Engineering ’29",
        photo: "kopal",
        linkedin: "https://www.linkedin.com/in/kopal-agrawal-912492252/",
        github: "https://github.com/kopal1237",
      },
    ],
  },
  {
    slug: "software",
    title: "Software and automation",
    members: [
      {
        name: "Aditya R Jemshetty",
        role: "Software Subsystem Lead",
        department: "Computer Science Engineering ’28",
        photo: "aditya",
        linkedin: "https://www.linkedin.com/in/aditya-r-jemshetty-036311331/",
        github: "https://github.com/Aditya5191",
      },
      {
        name: "Advithiya Duddu",
        role: "Software Subsystem Senior Member",
        department: "Computer Science Engineering ’28",
        photo: "advithiya",
        linkedin: "https://www.linkedin.com/in/advithiya-duddu",
        github: "https://github.com/codewithadvi",
      },
      {
        name: "Farha P K",
        role: "Software Subsystem Member",
        department: "Computer Science Engineering ’29",
        photo: "farha",
        linkedin: "https://in.linkedin.com/in/farha-pk-909b23207",
        github: "https://github.com/farha215",
      },
    ],
  },
  {
    slug: "research-subsystem",
    title: "Research",
    members: [
    ],
  },
  {
    slug: "management",
    title: "Management and design",
    members: [
      {
        name: "Sourish Sri Vignesh S",
        role: "Design Team Lead",
        department: "Computer Science Engineering ’28",
        photo: "sourish",
        linkedin: "https://www.linkedin.com/in/sourish-sri-vignesh-s-62a57b388/",
        github: "https://github.com/Sourish-19",
      },
      {
        name: "Pritisha Kakati",
        role: "Design Team Member",
        department: "Computer Science Engineering",
        photo: "prithisha",
        linkedin: "https://www.linkedin.com/in/pritisha-kakati-243571339/",
        github: "https://github.com/pclowdy",
      },
      {
        name: "Kaushiki Gupta",
        role: "Management Team Member",
        department: "Computer Science Engineering ’29",
        photo: null,
      },
    ],
  },
];
