type Source = { label: string; url: string };

const sugarBridgePhoto: Source = { label: "Photo courtesy of BEM FT Undip", url: "https://ft.undip.ac.id/wp-content/uploads/SugarBridge-BEM-FT-Undip-2026.webp" };
export const sugarBridgeDocumentation = {
  image: "/images/sugarbridge-bem-ft-undip.webp",
  imageAlt: "SugarBridge team with Sriwulan residents and program partners",
  source: sugarBridgePhoto,
};
const eduTechPhoto: Source = { label: "Photo courtesy of BEM FT Undip", url: "https://ft.undip.ac.id/wp-content/uploads/EduTech-BEM-FT-Undip-1.jpeg" };

export type Project = {
  target?: string;
  id: string;
  title: string;
  description: string;
  kind: "technical" | "digital" | "learning";
  art: "plum" | "rose" | "olive";
  image?: string;
  imageAlt?: string;
  technologies?: string[];
  documentation?: Source;
  demo?: string;
  repository?: string;
  featured?: boolean;
  placeholder?: boolean;
};

type ProfileEntry = {
  photo?: string;
  title: string;
  detail?: string;
  period?: string;
  source?: Source;
  certificate?: string;
};
export type SkillGroup = {
  id: "web" | "gis" | "media" | "speaking" | "community" | "fashion" | "teaching";
  title: string;
  description: string;
  tools: string[];
  link?: Source;
};

export type ProfileRole = { id: string; title: string; context: string };
type Focus = Source & { id: "tech" | "community" | "stage" | "fashion" | "teaching"; detail: string };

export type TimelineEntry = {
  id: string;
  organization: string;
  role: string;
  photo?: string;
  photos?: string[];
  period?: string;
  unit?: string;
  kind?: string;
  location?: string;
  contributions?: string[];
  skills?: string[];
  links?: Source[];
};

type Certification = {
  photo?: string;
  title: string;
  issuer: string;
  issued?: string;
  expired?: string;
  credentialId?: string;
  detail?: string;
};

const undip = "Universitas Diponegoro";
const bemFT = "BEM Fakultas Teknik Universitas Diponegoro";
const google = "Google Digital Academy (Skillshop)";

type Portfolio = {
  name: string;
  nickname: string;
  headline: string;
  bio: string[];
  facts: { label: string; value: string }[];
  focus: Focus[];
  roles: ProfileRole[];
  portrait: string;
  email?: string;
  resume?: string;
  social: Source[];
  skills: SkillGroup[];
  experience: (TimelineEntry & {group: "industry" | "community" | "teaching" | "funding"})[];
  speaking: TimelineEntry[];
  creative: TimelineEntry[];
  education: ProfileEntry[];
  training: ProfileEntry[];
  certifications: Certification[];
  awards: ProfileEntry[];
  projects: Project[];
};

export const portfolio: Portfolio = {
  "name": "Aisyah Apriliani Putri",
  "nickname": "Aprilia",
  "headline": "Computer Engineering · MC & Moderator · Model & Muse · Tutor & Teacher",
  "bio": [
    "I’m a passionate software engineering enthusiast, I’m a vocational high school graduate specializing in software engineering. Proficient in various programming languages and deeply understand the intricacies of IT. Currently pursuing a degree in computer engineering at Diponegoro University. Eager to enhance my skills and knowledge to drive innovation and collaborate on impactful projects in the ever-evolving tech industry. Let's connect and explore opportunities to make a difference together!"
  ],
  "facts": [
    {
      "label": "Field",
      "value": "Computer Engineering"
    },
    {
      "label": "University",
      "value": "Universitas Diponegoro"
    },
    {
      "label": "Location",
      "value": "Central Java"
    }
  ],
  "focus": [
    {
      "id": "teaching",
      "label": "Tutor & Teacher",
      "detail": "Private home-visit tutoring",
      "url": "#experience-tutor-teacher"
    },
    {
      "id": "tech",
      "label": "Technology",
      "detail": "Computer Engineering",
      "url": "#experience-pertamina"
    },
    {
      "id": "stage",
      "label": "On stage",
      "detail": "MC & Moderator",
      "url": "#panggung"
    },
    {
      "id": "fashion",
      "label": "Beauty & fashion",
      "detail": "Model · Muse · Affiliate content",
      "url": "#creative-work"
    },
    {
      "id": "community",
      "label": "Community",
      "detail": "Leadership & Organization",
      "url": "#experience-sugarbridge-lead"
    }
  ],
  "roles": [
    {
      "id": "student",
      "title": "Computer Engineering",
      "context": "Undergraduate · Diponegoro University"
    },
    {
      "id": "intern",
      "title": "Former SSC-ICT Intern",
      "context": "PT Pertamina Patra Niaga"
    },
    {
      "id": "host",
      "title": "MC & Moderator",
      "context": "Events, seminars & conversations"
    },
    {
      "id": "model",
      "title": "Model & Muse",
      "context": "Beauty & fashion"
    },
    {
      "id": "lead",
      "title": "Team Leader",
      "context": "SugarBridge"
    }
  ],
  "portrait": "/images/aprilia-portrait.webp",
  "social": [
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/aaprilia.c/"
    },
    {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/in/aisyahaprilianiputri/"
    }
  ],
  "skills": [
    {
      "id": "teaching",
      "title": "Tutor & Teacher",
      "description": "Private home-visit tutoring for kindergarten and primary school learners. Open to new teaching and tutoring opportunities.",
      "tools": ["Teaching", "Tutoring", "Learning support"],
      "link": {"label": "View my teaching experience", "url": "#experience-tutor-teacher"}
    },
    {
      "id": "web",
      "title": "Computer Engineering",
      "description": "Computer Engineering undergraduate at Diponegoro University, former SSC-ICT intern at Pertamina Patra Niaga, and recipient of an APTI Software Engineering competency certificate.",
      "tools": [
        "Web development",
        "GIS",
        "Software engineering"
      ],
      "link": {
        "label": "Explore my technical work",
        "url": "#experience-pertamina"
      }
    },
    {
      "id": "community",
      "title": "Leadership & Collaboration",
      "description": "Team leadership, project coordination, and collaboration with students, local partners, and communities.",
      "tools": [
        "Team leadership",
        "Teamwork",
        "Project coordination"
      ],
      "link": {
        "label": "Explore my leadership experience",
        "url": "#experience-sugarbridge-lead"
      }
    },
    {
      "id": "speaking",
      "title": "MC, Moderator & Speaker",
      "description": "Hosting events, guiding conversations, and sharing experiences with different audiences.",
      "tools": [
        "Event hosting",
        "Moderation",
        "Public speaking"
      ],
      "link": {
        "label": "Explore my on-stage work",
        "url": "#panggung"
      }
    },
    {
      "id": "fashion",
      "title": "Model, Muse & Affiliate Creator",
      "description": "Beauty and fashion, creative collaborations, and affiliate content with a personal point of view.",
      "tools": [
        "Modelling",
        "Creative collaboration",
        "Affiliate content"
      ],
      "link": {
        "label": "Explore my creative work",
        "url": "#creative-work"
      }
    }
  ],
  "experience": [
    {
      "id": "tutor-teacher",
      "photo": "/images/experience/tutor-home-visit.webp",
      "group": "teaching",
      "organization": "Private home-visit tutoring",
      "role": "Tutor & Teacher",
      "contributions": ["I provide private home-visit tutoring for kindergarten and primary school students, supporting their learning through individual sessions. I am also open to new teaching and tutoring opportunities."],
      "skills": ["Teaching", "Tutoring", "Communication"]
    },
    {
      "id": "pertamina",
      "group": "industry",
      "organization": "PT Pertamina Patra Niaga",
      "unit": "Shared Service Center · Information and Communication Technology",
      "role": "SSC ICT Intern",
      "kind": "Internship",
      "period": "From July 2026",
      "location": "Central Java, Indonesia",
      "contributions": [
        "Completed an SSC-ICT internship at Pertamina Patra Niaga and contributed to WebGIS Sinergi, connecting network, equipment, relationship, geospatial, and infrastructure information."
      ],
      "skills": [
        "JavaScript",
        "GIS",
        "WebGIS"
      ],
      "links": [
      ],
      "photos": [
        "/images/albums/07.webp",
        "/images/albums/10.webp",
        "/images/albums/06.webp"
      ]
    },
    {
      "id": "aprill-wears",
      "group": "industry",
      "organization": "APRILL WEARS",
      "role": "Business owner",
      "kind": "Entrepreneurship",
      "period": "From January 2024",
      "contributions": [
        "I run APRILL WEARS, a fashion business, with responsibilities in business strategy and decision-making."
      ],
      "skills": [
        "Business strategy",
        "Decision-making"
      ],
      "links": [
        {
          "label": "@aprill.wears",
          "url": "https://www.instagram.com/aprill.wears/"
        }
      ]
    },
    {
      "id": "arsip",
      "photos": ["/images/experience/library-outreach.webp", "/images/experience/library-internship.webp"],
      "links": [{"label": "View internship certificate", "url": "/documents/archives-library-internship-certificate.pdf"}],
      "group": "industry",
      "organization": "Dinas Kearsipan dan Perpustakaan Provinsi Central Java",
      "role": "Archives & Library Intern",
      "kind": "Internship",
      "period": "January – June 2023",
      "contributions": [
        "I developed an e-archive website, entered book records, and supported correspondence administration and library services.",
        "I also designed book covers and created Instagram content."
      ],
      "skills": [
        "HTML",
        "MySQL",
        "Data entry",
        "Graphic design"
      ]
    },
    {
      "id": "masterplan",
      "group": "community",
      "organization": "BEM Universitas Diponegoro",
      "unit": "Upgrading Social Awareness (USA)",
      "role": "Masterplan Competition · Team Leader",
      "period": "September 2026",
      "contributions": [
        "I coordinated concept development, proposal preparation, and the final presentation for an integrated palm sugar production system in Sriwulan Village."
      ],
      "links": [
        {
          "label": "View the SugarBridge project",
          "url": "#experience-sugarbridge-lead"
        }
      ],
      "photos": [
        "/images/masterplan/competition.webp",
        "/images/masterplan/award-2.webp",
        "/images/masterplan/award-1.webp",
        "/images/masterplan/award-3.webp",
        "/images/masterplan/proposal.webp"
      ]
    },
    {
      "id": "sugarbridge-lead",
      "group": "community",
      "organization": "BEM Fakultas Teknik Universitas Diponegoro",
      "unit": "Faculty of Engineering SDGs Student Group",
      "role": "Team Leader · SugarBridge",
      "period": "From February 2026",
      "location": "Desa Sriwulan, Kendal",
      "contributions": [
        "Led the WCU-funded SugarBridge team, working with Sriwulan residents, local government, and MSMEs on palm sugar production and digital branding."
      ],
      "skills": [
        "Team coordination",
        "Community development",
        "Digital marketing"
      ],
      "links": [
        {
          "label": "Photo courtesy of BEM FT Undip",
          "url": "https://ft.undip.ac.id/wp-content/uploads/SugarBridge-BEM-FT-Undip-2026.webp"
        }
      ],
      "photo": "/images/experience/sugarbridge-lead.webp"
    },
    {
      "id": "project-officer",
      "group": "community",
      "organization": "BEM Fakultas Teknik Universitas Diponegoro",
      "unit": "Faculty of Engineering SDGs Student Group · 2026",
      "role": "Project Officer",
      "period": "From February 2026",
      "photo": "/images/experience/project-officer.webp",
      "contributions": [
        "Served as Project Officer for the Faculty of Engineering SDGs Student Group, contributing to community-focused student programs."
      ]
    },
    {
      "id": "head-dimas",
      "group": "community",
      "organization": "BEM Fakultas Teknik Universitas Diponegoro",
      "role": "Head of Community Development Division",
      "period": "From January 2026",
      "photo": "/images/experience/head-dimas.webp",
      "contributions": [
        "Led the Community Development Division, bringing students together to plan programs and work alongside local communities."
      ]
    },
    {
      "id": "edutech-team",
      "group": "community",
      "organization": "BEM Fakultas Teknik Universitas Diponegoro",
      "role": "EduTech SDGs Team",
      "location": "SD Negeri Kebondowo 3",
      "contributions": [
        "Helped the EduTech team bring a Smart Digital Classroom and interactive learning materials to SDN Kebondowo 3, supporting teachers and students with digital tools."
      ],
      "links": [
      ],
      "photos": [
        "/images/experience/edutech-school-visit.webp",
        "/images/experience/edutech-school-team.webp",
        "/images/albums/11.webp",
        "/images/albums/05.webp"
      ]
    },
    {
      "id": "aksara-mahasiswa-2026",
      "group": "community",
      "organization": "BEM Fakultas Teknik Universitas Diponegoro",
      "role": "Information & Communication Division · Aksara Mahasiswa 2026",
      "unit": "Lolos Pendanaan DPPM BIMA · Mahasiswa Berdampak",
      "location": "Jragung Village, Demak, Central Java",
      "contributions": [
        "Part of Program Aksara Mahasiswa 2026, selected for DPPM BIMA Mahasiswa Berdampak funding. I contributed through the Information & Communication Division.",
        "The program focused on strengthening the corn value chain through post-harvest technology and developing agro-educational tourism based on local potential in Jragung Village."
      ],
      "photos": ["/images/experience/aksara-2026-team.webp", "/images/experience/aksara-2026-program.webp", "/images/experience/aksara-2026-infokom.webp"]
    },
    {
      "id": "pm-info",
      "group": "community",
      "organization": "BEM Fakultas Teknik Universitas Diponegoro",
      "unit": "BEM FT UNDIP Berdampak · Community Service Team",
      "role": "Information & Communication Division",
      "period": "September 2025 – January 2026",
      "photo": "/images/experience/pm-info.webp",
      "contributions": [
        "Contributed to information and communication activities for the BEM FT UNDIP Berdampak community service team."
      ]
    },
    {
      "id": "ecotech",
      "group": "community",
      "organization": "BEM Fakultas Teknik Universitas Diponegoro",
      "unit": "Faculty of Engineering SDGs Student Group · 2025",
      "role": "EcoTech Division",
      "period": "July – November 2025",
      "links": [
        {
          "label": "Sriwulan Community Development",
          "url": "#experience-ecotech"
        }
      ],
      "photo": "/images/experience/ecotech.webp",
      "contributions": [
        "Joined the EcoTech Division in supporting community-based sustainability initiatives through the Faculty of Engineering SDGs program."
      ]
    },
    {
      "id": "psdm",
      "group": "community",
      "organization": "Himpunan Mahasiswa Teknik Komputer",
      "role": "Human Resources Development (PSDM)",
      "period": "From May 2025",
      "photo": "/images/experience/psdm.webp",
      "contributions": [
        "Contributed to student development activities and served as secretary and treasurer."
      ]
    },
    {
      "id": "involuntir",
      "group": "community",
      "organization": "Involuntir",
      "role": "Volunteer",
      "period": "From January 2025",
      "contributions": [
        "Joined Involuntir volunteers and children from Nur Hidayah Orphanage for an educational visit to Lawang Sewu Museum."
      ],
      "photos": [
        "/images/albums/17.webp",
        "/images/albums/18.webp",
        "/images/albums/19.webp",
        "/images/albums/20.webp"
      ]
    }
  ],
  "speaking": [
    {
      "id": "ace",
      "organization": "THE ACE 2026 Seminar",
      "unit": "Universitas Diponegoro",
      "role": "Master of Ceremony (MC)",
      "period": "September 2026",
      "contributions": [
        "Hosted THE ACE 2026 on IIoT and edge computing, introducing Ahmad Nizar Shiddiqi and Ikhsan Anshori and guiding the discussion and session transitions."
      ],
      "photo": "/images/experience/ace.webp",
      "photos": [
        "/images/albums/03.webp",
        "/images/albums/02.webp",
        "/images/albums/01.webp"
      ]
    },
    {
      "id": "efest",
      "organization": "Engineering Festival 2025",
      "unit": "Universitas Diponegoro",
      "role": "Master of Ceremony (MC)",
      "period": "November 2025",
      "photos": [
        "/images/albums/13.webp",
        "/images/albums/14.webp"
      ],
      "contributions": [
        "Hosted Engineering Festival 2025, themed “Unlocking Your True Potential,” bringing together creativity and collaboration across UNDIP Engineering."
      ]
    },
    {
      "id": "career",
      "organization": "Career Seminar 2025 · Future Ready Career",
      "unit": "Universitas Diponegoro",
      "role": "Master of Ceremony (MC)",
      "period": "November 2025",
      "photo": "/images/experience/career.webp",
      "contributions": [
        "Hosted the Future Ready Career seminar, introducing speakers and guiding a conversation about preparing for professional opportunities."
      ]
    },
    {
      "id": "lkmm",
      "organization": "LKMPPD 2025",
      "unit": "Universitas Diponegoro",
      "role": "Master of Ceremony (MC)",
      "period": "November 2025",
      "photo": "/images/experience/lkmm.webp",
      "contributions": [
        "Hosted LKMPPD 2025, guiding the event flow for a student leadership and management development program."
      ]
    },
    {
      "id": "fordimas-2",
      "organization": "FORDIMAS 2",
      "unit": "BEM Fakultas Teknik Universitas Diponegoro",
      "role": "Master of Ceremony (MC)",
      "period": "6 September 2025",
      "location": "Panti Werda Pengayoman",
      "contributions": [
        "Hosted FORDIMAS 2, a community discussion about elderly mental health, and guided activities with residents of Panti Werda Pengayoman."
      ],
      "photo": "/images/experience/fordimas-2.webp"
    },
    {
      "id": "pkkmb",
      "organization": "PKKMB & Character Education · Computer Engineering 2025",
      "unit": "Universitas Diponegoro",
      "role": "Master of Ceremony (MC)",
      "period": "19 August 2025",
      "photos": [
        "/images/experience/pmb-1.webp",
        "/images/experience/pmb-2.webp"
      ],
      "contributions": [
        "Hosted the welcome and character education program for new Computer Engineering students, introducing sessions and keeping participants engaged."
      ]
    },
    {
      "id": "digiclass",
      "organization": "DigiClass · Personal Branding Through Digital Platforms",
      "unit": "Universitas Diponegoro",
      "role": "Moderator",
      "period": "June 2025",
      "contributions": [
        "Moderated DigiClass on “Personal Branding Through Digital Platforms” with Dr. Delphi Hanggoro, S.T., M.T., leading the discussion, Q&A, and audience engagement."
      ],
      "photo": "/images/experience/digiclass.webp"
    },
    {
      "id": "fordimas-1",
      "organization": "FORDIMAS 1",
      "unit": "BEM Fakultas Teknik Universitas Diponegoro",
      "role": "Master of Ceremony (MC)",
      "period": "27 April 2025",
      "contributions": [
        "Hosted FORDIMAS 2025, introducing speakers, managing the event flow, facilitating discussions, and engaging participants throughout the community forum."
      ],
      "photo": "/images/experience/fordimas-1.webp"
    },
    {
      "id": "rei",
      "organization": "REI EXPO II",
      "unit": "DPD REI Central Java",
      "role": "Master of Ceremony (MC)",
      "period": "April 2025",
      "photos": [
        "/images/albums/15.webp",
        "/images/albums/16.webp"
      ],
      "contributions": [
        "Hosted REI EXPO II in Central Java, keeping the program flowing and engaging visitors and industry professionals."
      ]
    },
    {
      "id": "pplg",
      "organization": "PPLG SMKN 2 Semarang",
      "role": "Speaker",
      "contributions": [
        "Shared learning experiences, skill development, and perspectives beyond the classroom with PPLG students at SMKN 2 Semarang."
      ],
      "photos": [
        "/images/albums/12.webp"
      ]
    },
    {
      "id": "campus-expo",
      "organization": "Campus Expo · SMKN 2 Semarang",
      "role": "Alumni speaker",
      "contributions": [
        "Together with fellow Software Engineering alumni, I shared our experiences of applying to university."
      ]
    },
    {
      "id": "gathering",
      "organization": "Computer Engineering · Class of 2024 Gathering",
      "unit": "Universitas Diponegoro",
      "role": "Master of Ceremony (MC)",
      "contributions": [
        "Hosted the first gathering for the Computer Engineering Class of 2024, helping new classmates connect through a welcoming event."
      ]
    },
    {
      "id": "sim-square",
      "organization": "Sim Square Semarang",
      "role": "Master of Ceremony (MC)",
      "photos": [
        "/images/albums/22.webp",
        "/images/albums/23.webp",
        "/images/albums/24.webp"
      ],
      "contributions": [
        "Co-hosted live events at Sim Square Semarang, introducing performers, keeping the audience engaged, and managing transitions."
      ]
    },
    {
      "id": "podcast",
      "organization": "Student Podcast Program Launch",
      "role": "Guest speaker",
      "photos": [
        "/images/albums/21.webp"
      ],
      "contributions": [
        "Joined a student podcast as a guest speaker to introduce our division’s new program."
      ]
    }
  ],
  "education": [
    {
      "title": "Universitas Diponegoro",
      "period": "From April 2024",
      "detail": "Computer Engineering, with an interest in programming and web development."
    },
    {
      "title": "SMKN 2 Semarang",
      "period": "2021 – 2024",
      "detail": "Software Engineering. Active in the student council's arts and creative activities during 2021–2022."
    }
  ],
  "training": [
    {
      "title": "Mandarin Language Training · HSK Completed",
      "period": "2026 · Universitas Diponegoro",
      "detail": "Completed the third Mandarin language training cohort at Diponegoro University and sat the HSK exam.",
      "photo": "/images/hsk-completed.webp"
    },
    {
      "title": "UI/UX Research and Design",
      "period": "MySkill",
      "detail": "Studied user research with Cecilia Santi Suksesi and completed an introductory UI/UX research and design assignment."
    },
    {
      "title": "Affiliate Content Webinar",
      "period": "Slice Group × NIVEA",
      "detail": "Explored storytelling for affiliate content and audience engagement with Fathia Fairuza."
    }
  ],
  "certifications": [
    {
      "title": "Mandarin Language Training — Certificate of Completion",
      "issuer": "Diponegoro University",
      "detail": "Completed Mandarin language training at Diponegoro University and took the HSK examination."
    },
    {
      "title": "AI-Powered Performance Ads Certification",
      "issuer": "Google Digital Academy (Skillshop)",
      "issued": "January 2025",
      "expired": "January 2026",
      "photo": "/images/certificates/google-performance-ads.webp",
      "credentialId": "129390929"
    },
    {
      "title": "Conversion Optimization Certification Exam",
      "issuer": "Google Digital Academy (Skillshop)",
      "issued": "January 2025",
      "expired": "January 2026",
      "photo": "/images/certificates/google-conversion-optimization.webp",
      "credentialId": "129386435"
    },
    {
      "title": "Classical Cryptography",
      "issuer": "Cyber Academy Indonesia",
      "issued": "January 2025",
      "photo": "/images/certificates/classical-cryptography.webp",
      "credentialId": "CCFB01101250085"
    },
    {
      "title": "Introduction to Information Security",
      "issuer": "Cyber Academy Indonesia",
      "issued": "January 2025",
      "photo": "/images/certificates/information-security.webp",
      "credentialId": "PKMI01101250084"
    },
    {
      "title": "IT Essentials",
      "photo": "/images/certificates/cisco-it-essentials.webp",
      "issuer": "Cisco Networking Academy",
      "issued": "December 2024",
      "detail": "Offered through Computer Engineering at Diponegoro University, covering mobile devices and computer hardware installation."
    },
    {
      "title": "Certificate of Competence in Software Engineering",
      "issuer": "Asosiasi Profesi Telematika Indonesia (APTI)",
      "issued": "March 2024",
      "expired": "July 2024",
      "detail": "Competency in software engineering, including HTML and CSS.",
      "photo": "/images/albums/25.webp",
      "credentialId": "0228.APTI.RPL.IV.2024"
    },
    {
      "title": "Certificate of Appreciation",
      "photo": "/images/certificates/osis-appreciation.webp",
      "issuer": "SMKN 2 Semarang",
      "issued": "January 4, 2023",
      "credentialId": "006/421.6/I/2022",
      "detail": "Recognition for service in the Arts Appreciation and Creation division of the SMKN 2 Semarang student council (OSIS), 2021/2022."
    }
  ],
  "awards": [
    {
      "title": "1st Place · Masterplan Competition",
      "period": "2026 · BEM Fakultas Teknik",
      "detail": "Led the team proposing an integrated palm sugar production system for Sriwulan Village. The proposal also secured funding through UNDIP's Upgrading Social Awareness 2026."
    },
    {
      "title": "Staff of the Month · Community Development",
      "period": "June 2025 · BEM FT Undip"
    }
  ],
  "projects": [
    {
      "id": "sugarbridge",
      "title": "SugarBridge · DESBIN 2026",
      "description": "Led a team supporting palm sugar MSMEs in Sriwulan, Kendal. The team developed an Auto-Sieve Multi-Mesh and supported production workflow, quality standardization, and digital marketing.",
      "kind": "technical",
      "art": "plum",
      "featured": true,
      "image": "/images/sugarbridge-bem-ft-undip.webp",
      "imageAlt": "SugarBridge team with Sriwulan residents and program partners",
      "technologies": [
        "Auto-Sieve Multi-Mesh",
        "Quality standardization",
        "MSME support"
      ],
      "documentation": {
        "label": "Photo courtesy of BEM FT Undip",
        "url": "https://ft.undip.ac.id/wp-content/uploads/SugarBridge-BEM-FT-Undip-2026.webp"
      },
      "target": "#experience-sugarbridge-lead"
    },
    {
      "id": "webgis-sinergi",
      "title": "WebGIS Sinergi",
      "description": "Contributed to WebGIS Sinergi, a network, equipment, relationship, geospatial, and infrastructure information system, during my SSC ICT internship at Pertamina Patra Niaga.",
      "kind": "technical",
      "art": "olive",
      "featured": true,
      "technologies": [
        "JavaScript",
        "GIS",
        "WebGIS"
      ],
      "image": "/images/pertamina-cover.webp",
      "imageAlt": "Aprilia at PT Pertamina Patra Niaga",
      "target": "#experience-pertamina"
    },
    {
      "id": "edutech-kebondowo",
      "title": "EduTech · SDN Kebondowo 3",
      "description": "Helped introduce a Smart Digital Classroom and interactive teaching materials at SDN Kebondowo 3.",
      "kind": "digital",
      "art": "rose",
      "featured": true,
      "image": "/images/edutech-bem-ft-undip.webp",
      "imageAlt": "EduTech team and educators at SDN Kebondowo 3",
      "technologies": [
        "Smart Digital Classroom",
        "Media ajar interaktif"
      ],
      "documentation": {
        "label": "Photo courtesy of BEM FT Undip",
        "url": "https://ft.undip.ac.id/wp-content/uploads/EduTech-BEM-FT-Undip-1.jpeg"
      },
      "target": "#experience-edutech-team"
    },
    {
      "id": "sugarbridge-branding",
      "title": "Sriwulan Palm Sugar Product Website",
      "description": "Part of the SugarBridge team project. Packaging QR codes lead to a website with ingredients, production details, dates, and purchasing information.",
      "kind": "digital",
      "art": "plum",
      "technologies": [
        "Digital branding",
        "QR code"
      ],
      "target": "#experience-sugarbridge-lead"
    },
    {
      "id": "desbin-sriwulan-2025",
      "title": "Desa Binaan · Sriwulan 2025",
      "description": "Participated in community initiatives including aquaponics, biopores, automatic irrigation, maggot cultivation, and pyrolysis equipment trials.",
      "kind": "technical",
      "art": "olive",
      "technologies": [
        "Smart farming",
        "Waste management"
      ],
      "target": "#experience-ecotech"
    },
    {
      "id": "the-ace-hosting",
      "title": "THE ACE · Event Hosting",
      "description": "Hosted a seminar on IIoT and edge computing, introducing speakers and guiding the conversation.",
      "kind": "digital",
      "art": "plum",
      "featured": true,
      "image": "/images/albums/03.webp",
      "imageAlt": "Aprilia hosting THE ACE seminar",
      "technologies": [
        "Master of Ceremony",
        "Audience engagement"
      ],
      "target": "#experience-ace"
    },
    {
      "id": "engineering-festival",
      "title": "Engineering Festival · MC",
      "description": "Co-hosted Engineering Festival 2025, bringing together creativity and collaboration across UNDIP Engineering.",
      "kind": "digital",
      "art": "rose",
      "featured": true,
      "image": "/images/albums/13.webp",
      "imageAlt": "Aprilia at Engineering Festival 2025",
      "technologies": [
        "Event hosting",
        "Public speaking"
      ],
      "target": "#experience-efest"
    },
    {
      "id": "hsk-completed",
      "title": "HSK Completed",
      "description": "Completed Mandarin language training at Diponegoro University and sat the HSK exam. A milestone in my language-learning journey.",
      "kind": "learning",
      "art": "plum",
      "featured": true,
      "image": "/images/hsk-completed.webp",
      "imageAlt": "Aprilia holding Mandarin training and HSK documents alongside a fellow participant",
      "technologies": [
        "Mandarin",
        "Language learning"
      ],
      "documentation": {
        "label": "View training & learning",
        "url": "/#pelatihan"
      },
      "target": "#pelatihan"
    }
  ],
  "creative": [
    {
      "id": "model-muse",
      "organization": "Beauty & Fashion",
      "role": "Model & Muse",
      "contributions": [
        "Open to modelling and muse collaborations in beauty, fashion, and visual storytelling."
      ],
      "links": [
        {
          "label": "Discuss a collaboration",
          "url": "#kontak"
        }
      ]
    },
    {
      "id": "affiliate",
      "organization": "Beauty & Fashion",
      "role": "Affiliate Content Creator",
      "contributions": [
        "Creating beauty and fashion content with an emphasis on personal storytelling and audience engagement."
      ],
      "links": [
        {
          "label": "Get in touch",
          "url": "#kontak"
        }
      ]
    }
  ]
};
export const profileSections = [
  { id: "pendidikan", title: "Education", entries: portfolio.education },
  { id: "pelatihan", title: "Training & Learning", entries: portfolio.training },
];

export const credentials = [
  { id: "pengalaman", title: "Experience", entries: portfolio.experience },
  { id: "panggung", title: "MC & Moderation", entries: portfolio.speaking },
  ...profileSections,
  { id: "sertifikasi", title: "Certifications", entries: portfolio.certifications },
];

export type ModelPortrait = { id: string; src: string; series: string; alt: string };
export const modelGallery: ModelPortrait[] = [
  {
    "id": "portrait-01",
    "src": "/images/model-muse/01.webp",
    "series": "After dusk",
    "alt": "Aprilia in a black dress during an outdoor portrait session"
  },
  {
    "id": "portrait-02",
    "src": "/images/model-muse/02.webp",
    "series": "Golden light",
    "alt": "Aprilia in a white lace top during a warm-light portrait session"
  },
  {
    "id": "portrait-03",
    "src": "/images/model-muse/03.webp",
    "series": "Golden light",
    "alt": "Aprilia in a white lace top during a warm-light portrait session"
  },
  {
    "id": "portrait-04",
    "src": "/images/model-muse/04.webp",
    "series": "After dusk",
    "alt": "Aprilia in a black dress during an outdoor portrait session"
  },
  {
    "id": "portrait-05",
    "src": "/images/model-muse/05.webp",
    "series": "Golden light",
    "alt": "Aprilia in a white lace top during a warm-light portrait session"
  },
  {
    "id": "portrait-06",
    "src": "/images/model-muse/06.webp",
    "series": "After dusk",
    "alt": "Aprilia in a black dress during an outdoor portrait session"
  },
  {
    "id": "portrait-07",
    "src": "/images/model-muse/07.webp",
    "series": "After dusk",
    "alt": "Aprilia in a black dress during an outdoor portrait session"
  },
  {
    "id": "portrait-08",
    "src": "/images/model-muse/08.webp",
    "series": "After dusk",
    "alt": "Aprilia in a black dress during an outdoor portrait session"
  },
  {
    "id": "portrait-09",
    "src": "/images/model-muse/09.webp",
    "series": "After dusk",
    "alt": "Aprilia in a black dress during an outdoor portrait session"
  },
  {
    "id": "portrait-10",
    "src": "/images/model-muse/10.webp",
    "series": "Golden light",
    "alt": "Aprilia in a white lace top during a warm-light portrait session"
  },
  {
    "id": "portrait-11",
    "src": "/images/model-muse/11.webp",
    "series": "Golden light",
    "alt": "Aprilia in a white lace top during a warm-light portrait session"
  },
  {
    "id": "portrait-12",
    "src": "/images/model-muse/12.webp",
    "series": "Golden light",
    "alt": "Aprilia in a white lace top during a warm-light portrait session"
  },
  {
    "id": "portrait-13",
    "src": "/images/model-muse/13.webp",
    "series": "Golden light",
    "alt": "Aprilia in a white lace top during a warm-light portrait session"
  },
  {
    "id": "portrait-14",
    "src": "/images/model-muse/14.webp",
    "series": "Golden light",
    "alt": "Aprilia in a white lace top during a warm-light portrait session"
  },
  {
    "id": "portrait-15",
    "src": "/images/model-muse/15.webp",
    "series": "Golden light",
    "alt": "Aprilia in a white lace top during a warm-light portrait session"
  },
  {
    "id": "portrait-16",
    "src": "/images/model-muse/16.webp",
    "series": "Golden light",
    "alt": "Aprilia in a white lace top during a warm-light portrait session"
  },
  {
    "id": "portrait-17",
    "src": "/images/model-muse/17.webp",
    "series": "Golden light",
    "alt": "Aprilia in a white lace top during a warm-light portrait session"
  }
];
