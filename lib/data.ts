export type Layer = "tech" | "platform" | "skill"

export type Skill = {
    name: string
    level: "Expert" | "Advanced" | "Intermediate" | "inUse"
    years: number
    layer: Layer
    /** Rendered as a large tile in 01 / SKILLS. Everything else lives in 00 / STACK INDEX. */
    featured?: boolean
}

/** The three semantic accent layers. Tailwind classes, not hex — keeps purge happy. */
export const LAYERS: Record<Layer, { label: string; text: string; bg: string; border: string }> = {
    tech: {label: "Build it", text: "text-amber-400", bg: "bg-amber-400", border: "border-amber-400"},
    platform: {label: "Run it", text: "text-sky-400", bg: "bg-sky-400", border: "border-sky-400"},
    skill: {label: "Concepts", text: "text-emerald-400", bg: "bg-emerald-400", border: "border-emerald-400"},
}

/** Ordinal scale — 3 segments, not a percentage. Definitions are shown, not implied. */
export const LEVELS = {
    Expert: {
        filled: 3,
        definition: "Can teach it, break it, and fix it at 3am without panicking.",
    },
    Advanced: {
        filled: 2,
        definition: "Trust myself with it in prod. Know where it bites.",
    },
    Intermediate: {
        filled: 1,
        definition: "Get stuff done. Still google things.",
    },
    inUse: {
        filled: 0,
        definition: "Touch it regularly, haven't rated myself. Ask if you're curious.",
    },
} as const

export const skills: Skill[] = [
    {name: "Java && Maven", level: "Expert", years: 13, layer: "tech", featured: true},
    {name: "Quarkus", level: "Expert", years: 2, layer: "tech"},
    {name: "Spring Boot", level: "Expert", years: 8, layer: "tech"},
    {name: "Git", level: "Expert", years: 12, layer: "tech"},
    {name: "Python", level: "Advanced", years: 8, layer: "tech"},
    {name: "JavaScript/TypeScript && Node.js", level: "Advanced", years: 5, layer: "tech"},
    {name: "PostgreSQL && PostGIS", level: "Advanced", years: 10, layer: "tech"},
    {name: "MongoDB", level: "Advanced", years: 5, layer: "tech"},
    {name: "Camunda", level: "Advanced", years: 5, layer: "tech"},
    {name: "Scala && sbt", level: "Intermediate", years: 3, layer: "tech"},

    {name: "Linux", level: "Expert", years: 13, layer: "platform"},
    {name: "GitLab CI || GitHub Actions", level: "Expert", years: 10, layer: "platform"},
    {name: "AWS", level: "Advanced", years: 7, layer: "platform"},
    {name: "Cloudflare", level: "Advanced", years: 5, layer: "platform"},
    {name: "Kubernetes && OpenShift", level: "Advanced", years: 6, layer: "platform", featured: true},
    {name: "Hypervisors && VPS", level: "Advanced", years: 8, layer: "platform"},
    {name: "Docker && Podman", level: "Advanced", years: 8, layer: "platform"},
    {name: "Ansible", level: "Advanced", years: 6, layer: "platform"},
    {name: "Azure", level: "Intermediate", years: 3, layer: "platform"},
    {name: "Terraform", level: "Intermediate", years: 4, layer: "platform"},

    {name: "Agile && Scrum", level: "Expert", years: 13, layer: "skill", featured: true},
    {name: "CI/CD", level: "Expert", years: 13, layer: "skill"},
    {name: "DevOps", level: "Expert", years: 13, layer: "skill"},
    {name: "Cloud", level: "Expert", years: 13, layer: "skill"},
    {name: "REST", level: "Expert", years: 13, layer: "skill"},
    {name: "SQL", level: "Expert", years: 13, layer: "skill"},
    {name: "NoSQL", level: "Advanced", years: 12, layer: "skill"},
    {name: "AI assistants && LLM/Agents/RAG", level: "Advanced", years: 1, layer: "skill"},
    {name: "BPMN", level: "Intermediate", years: 1, layer: "skill"},
    {name: "Lowcode/Nocode", level: "inUse", years: 2, layer: "skill"},
    {name: "GraphQL", level: "inUse", years: 1, layer: "skill"},
]

export type Employer = {
    role: string
    company: string
    period: string
    location: string
    bullets: string[]
    stack?: string[]
}

export const employers: Employer[] = [
    {
        role: "Senior Software Engineer, Dojoo.io",
        company: "Nederland Eet Groep B.V.",
        period: "March 2022 – Present",
        location: "Zwolle",
        bullets: [
            "Guided the pivot of an internal IT team into an external consultancy, defining new ways of working and positioning.",
            "Mentored 3 engineers through the transition into a consultancy role — career growth, client communication, and technical leadership.",
            "Embedded in client teams as Tech Lead, Scrum Master, and DevOps engineer; coach client-side team leads on architecture decisions and debugging approaches.",
        ],
    },
    {
        role: "Senior Java Backend Developer, Homie",
        company: "Nederland Eet Groep B.V.",
        period: "October 2021 – Present",
        location: "Zwolle",
        bullets: [
            "Owned the architectural roadmap for a live food-ordering platform: Java 8 → 17, Spring Boot 2 → 3, zero downtime.",
            "Designed and delivered new product features end-to-end: push notifications, Mollie payment integration, customer loyalty system.",
            "Made infra and stack decisions under real business constraints — kept the platform running through multiple environment migrations.",
        ],
        stack: ["Java 17", "Spring Boot 3", "PostgreSQL/PostGIS", "GitLab CI", "Docker", "AWS", "Ubuntu"],
    },
    {
        role: "Senior Software Developer",
        company: "Opinity B.V. (now: Vormer IT)",
        period: "July 2019 – September 2021",
        location: "Zwolle",
        bullets: [
            "Served as Scrum Master across multiple client projects, unblocking teams and coaching clients on Agile ways of working.",
            "Designed and built a production Kubernetes cluster on DigitalOcean including CI/CD pipeline for a client.",
            "Implemented SRE practices with Squadcast and Freshservice, improving incident response.",
        ],
    },
    {
        role: "Backend Developer",
        company: "Asellion (now: Covestro Direct Store)",
        period: "October 2018 – June 2019",
        location: "Amsterdam",
        bullets: [
            "Joined an early-stage B2B chemical industry e-commerce startup and introduced Agile/Scrum company-wide.",
            "Participated in Holacracy governance as Rep Link.",
            "Contributed to migrating the platform from on-premise to AWS using containerisation and infrastructure-as-code.",
        ],
        stack: ["Java EE", "PostgreSQL", "AWS", "Terraform", "Packer"],
    },
    {
        role: "Software Engineer",
        company: "MetrixLab",
        period: "September 2017 – August 2018",
        location: "Rotterdam",
        bullets: [
            "Designed and built the integration API between two incompatible technology worlds — JVM/Scala data platform and .NET reporting layer — enabling a key enterprise client integration.",
            "Architected and executed a full infra migration from Rackspace to VMware on-premise using Ansible, significantly reducing hosting costs.",
            "Acted as technical bridge between business stakeholders and engineering teams across two continents.",
        ],
        stack: ["Java/Scala", "REST", "Ubuntu", "Ansible"],
    },
    {
        role: "Software Developer",
        company: "Oxyme (now: Toluna/MetrixLab)",
        period: "May 2016 – August 2017",
        location: "Rotterdam",
        bullets: [
            "Built and maintained the full data pipeline from Social Media APIs (Facebook, Twitter GNIP, Reddit) through to business insights reporting.",
            "Led a near-shore development team in Romania.",
        ],
        stack: ["Scala/Java", "MongoDB", "PostgreSQL", "ActiveMQ", "Akka", "Linux", "Rackspace IaaS"],
    },
    {
        role: "Software Developer",
        company: "iBanx HSE (now: Unite-X)",
        period: "February 2013 – January 2016",
        location: "Amsterdam",
        bullets: [
            "Started my career maintaining and extending a Java 6 codebase in the process industry — end-to-end: requirements, build, test.",
            "Built DevOps automation with Docker, Jenkins, Rundeck, and Nexus; automated TEST environment rollouts used company-wide.",
            "Improved and automated Cucumber test suite, delivering major quality and developer experience gains.",
        ],
        stack: ["Java 6", "Spring", "Turbine", "Velocity", "PostgreSQL", "MS SQL", "Oracle", "Git", "Scrum", "Jenkins", "Docker", "Rundeck", "Cucumber"],
    },
]

export type Project = {
    title: string
    client: string
    company: string
    period: string
    description: string
    bullets: string[]
    tech: string[]
}

export const projects: Project[] = [
    {
        title: "DevOps Engineer — Belastingdienst",
        client: "Belastingdienst",
        company: "Dojoo.io",
        period: "April 2025 – Present",
        description:
            "Greenfield system for new tax legislation — designed to become a reusable blueprint for future regulatory implementations across the department.",
        bullets: [
            "Collaborated with the Solution Architect and team on a solid building block for future regulatory implementation.",
            "Led a team effort to get high code quality verified by SonarQube and SIG measurements.",
            "Built a DTAP environment for the team on OpenShift with fast Tekton pipelines and ArgoCD feature branch deployments.",
            "Conformed to the organizational Golden Path for software delivery including Observability, Security and Integration best practices.",
        ],
        tech: ["Java 21", "Quarkus", "Camunda", "GitOps", "MQ", "OpenShift", "Tekton", "ArgoCD"],
    },
    {
        title: "Tech Lead / Solution Architect IAM — DICTU",
        client: "DICTU",
        company: "Dojoo.io",
        period: "June 2022 – May 2025",
        description:
            "Full ownership of architecture and delivery on a 3-year Identity & Access Management platform for a Dutch government ministry — end-to-end, with a lean team of 4.",
        bullets: [
            "Designed the full solution architecture: LDAP integration, role model, API layer, frontend, and deployment topology.",
            "Co-authored the Project Architecture document; primary technical interface to two Solution Architects and Project Lead.",
            "Translated ambiguous organisational requirements into concrete, buildable specs — repeatedly.",
        ],
        tech: ["Java 17", "Spring Boot", "PostgreSQL", "LDAP", "Vaadin", "GitLab CI", "Docker", "RHEL"],
    },
    {
        title: "Backend Java Developer — Schiphol Airport",
        client: "Schiphol Airport",
        company: "Opinity B.V.",
        period: "August 2019 – February 2021",
        description:
            "NoSQL database migration for a critical operational data platform at Amsterdam Airport Schiphol.",
        bullets: [
            "Refactored the Java EE data layer for a number of supporting applications to swap Tamino XML store to MarkLogic.",
            "Guided the team in automating deployment of a high-availability MarkLogic cluster with Ansible.",
        ],
        tech: ["Java 8", "Java EE", "Camel", "MarkLogic", "Ansible", "XML", "XQuery"],
    },
]

export type Education = { degree: string; institution: string; year: string }

export const education: Education[] = [
    {degree: "Master of Science, Software Engineering", institution: "University of Amsterdam", year: "2013"},
    {degree: "Pre-master, Computer Science", institution: "University of Amsterdam", year: "2011"},
    {degree: "Bachelor of Applied Science, Forensic Science", institution: "Amsterdam University of Applied Sciences", year: "2010"},
    {degree: "Propaedeutic, Computer Science", institution: "Amsterdam University of Applied Sciences", year: "2008"},
]

export type Certification = { name: string; issuer: string; year: string }

export const certifications: Certification[] = [
    {name: "Splunk4Rookies", issuer: "Splunk", year: "2024"},
    {name: "Beginnen met Leidinggeven", issuer: "Kenneth Smit Direct", year: "2023"},
    {name: "Professional Scrum Master I", issuer: "Scrum.org", year: "2023"},
    {name: "Axway APIM Developer Track", issuer: "Axway", year: "2022"},
]

export type Activity = {
    title: string
    subtitle: string
    description: string
}

export const activities: Activity[] = [
    {
        title: "Performance Management Tool",
        subtitle: "Personal · Ongoing",
        description:
            "Building a lightweight performance management tool for team leads — scoped, built, then paused pending real user feedback before pushing further. Not every side project needs to ship; some need to sit and be tested against actual use first.",
    },
    {
        title: "Self-Hosted Infrastructure",
        subtitle: "Personal · Ongoing",
        description:
            "Run a home lab covering email (Soverin + PGP), DNS filtering, monitoring (ELK), password management (Vaultwarden), and workflow automation (n8n) on a VPS with Tailscale networking. Where the architecture opinions get tested before they reach client work.",
    },
    {
        title: "Cooking & Gardening",
        subtitle: "Personal · Ongoing",
        description:
            "Kitchen and garden as the other systems I maintain — one with recipes instead of runbooks, the other with a lot more waiting for feedback loops to close.",
    },
    {
        title: "Batavierenrace",
        subtitle: "Radio Communications Team · University of Twente · 2008–2012",
        description:
            "Member of the radio communications team for one of the world's largest relay races (8,500 participants). Built several software systems for equipment tracking, GPS logging, and dispatch operations.",
    },
    {
        title: "ForensX",
        subtitle: "Founder & Chair · Hogeschool van Amsterdam · 2008–2010",
        description:
            "Founded the student association ForensX for the Forensic Science bachelor programme at the Amsterdam University of Applied Sciences.",
    },
]

export type Profile = {
    name: string
    role: string
    headline: string
    location: string
    bio: string[]
    socials: {
        github: string
        gitlab: string
        bitbucket: string
        linkedin: string
    }
}

export const profile: Profile = {
    name: "Jasper Timmer MSc",
    role: "SOLUTION ARCHITECT & TECH LEAD",
    headline: "Architecting robust systems, grounded in production reality.",
    location: "Zwolle, Netherlands",
    bio: [
        "Solution Architect & Tech Lead with 13+ years of experience building mission-critical platforms. Hands-on backend experience, solid technical trade-offs, and practical team guidance.",
        "I connect the dots between business domain, system landscape, and the engineers building it.",
    ],
    socials: {
        github: "https://github.com/jjwtimmer",
        gitlab: "https://gitlab.com/jjwtimmer",
        bitbucket: "https://bitbucket.org/jjwtimmer",
        linkedin: "https://linkedin.com/in/jjwtimmer",
    },
}

/**
 * Base64 of the contact address — kept encoded so the plaintext never lands in
 * the statically exported HTML. Decode client-side only (see ObfuscatedEmail).
 * To change: btoa("new@address.tld") in a browser console.
 */
export const EMAIL_ENCODED = "Y29udGFjdEBqYXNwZXJ0aW1tZXIubmw="
