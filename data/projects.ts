export interface Project {
  id: string
  title: string
  slug: string
  description: string
  tech_stack: string[]
  thumbnail_url: string
  live_url: string | null
  is_featured: boolean
  content: string
  role: string
  year?: string
  category?: string
  gallery?: string[]
}

export const projectsData: Project[] = [
  {
    id: "1",
    title: "Cloudraya Panel V2",
    slug: "cloudraya-panel-v2",
    description: "Modernizing the Cloudraya cloud management panel with Nuxt.js, reusable UI components, and updated workflows from the legacy v1 application.",
    tech_stack: ["Nuxt.js", "Vue.js", "JavaScript", "REST APIs"],
    role: "Frontend Developer at Wowrack Indonesia",
    thumbnail_url: "/images/projects/cloudraya-v2.jpg",
    live_url: "https://panel.cloudraya.com",
    is_featured: true,
    content: `
      <h2 class="text-2xl font-display text-primary mb-4 mt-8">Project Context</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">Cloudraya v2 is the next version of the cloud management panel at Wowrack Indonesia. My work focuses on moving the legacy v1 frontend into a Nuxt.js application and updating the workflows customers use to manage their cloud services.</p>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">My Contribution</h2>
      <ul class="list-disc pl-6 text-on-surface-variant mb-6 space-y-3 leading-relaxed">
        <li>Develop the v2 panel in Nuxt.js and refactor legacy frontend code into reusable UI components.</li>
        <li>Translate existing application workflows into updated interfaces and connect them to backend APIs.</li>
        <li>Work with stakeholders on requirements, mockups, and workflow validation before implementation.</li>
      </ul>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">What This Work Involved</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">This project combines frontend modernization with ongoing product development. My contribution is the interface and integration work that turns existing cloud operations into reusable components and updated user workflows.</p>
    `,
    category: "Panel",
    gallery: [
      "/images/projects/cloudraya-v2-2.jpg",
      "/images/projects/cloudraya-v2-3.jpg"
    ]
  },
  {
    id: "2",
    title: "Cloudraya",
    slug: "cloudraya",
    description: "Building and maintaining cloud management interfaces for a VPS platform serving 1,700+ active users, from virtual machines and storage to connected cloud services.",
    tech_stack: ["Vue.js", "Laravel", "JavaScript", "REST APIs"],
    role: "Frontend Developer at Wowrack Indonesia",
    thumbnail_url: "/images/projects/cloudraya.jpg",
    live_url: "https://cp.cloudraya.com/",
    is_featured: true,
    content: `
      <h2 class="text-2xl font-display text-primary mb-4 mt-8">Project Context</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">Cloudraya is a VPS platform at Wowrack Indonesia serving 1,700+ active users. As a frontend developer, I build and maintain the interfaces customers use to manage infrastructure and access connected cloud services.</p>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">My Contribution</h2>
      <ul class="list-disc pl-6 text-on-surface-variant mb-6 space-y-3 leading-relaxed">
        <li>Build interfaces for creating and managing virtual machines, public IP addresses, storage, snapshots, and custom operating systems.</li>
        <li>Integrate frontend workflows with backend APIs using Vue.js and Laravel.</li>
        <li>Develop service integrations across the Cloudraya ecosystem, including DNS management, AWS resources, Acronis, Zimbra, S3 Bucket, MinIO, and snapshots.</li>
        <li>Clarify requirements with stakeholders, create mockups, and validate workflows before implementation.</li>
        <li>Investigate issues across development, staging, and production, and refactor application code within an Agile/Scrum team.</li>
      </ul>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">What This Work Involved</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">My work spans feature development and maintenance of a live product. The focus is making cloud services usable through connected interfaces and resolving issues encountered as those interfaces move into production.</p>
    `,
    category: "Web App",
    gallery: []
  },
  {
    id: "3",
    title: "Neucloud Telkom Indonesia",
    slug: "neucloud-telkom",
    description: "Developing and maintaining a white-label cloud application for Telkom Indonesia from the shared Wowrack cloud application codebase.",
    tech_stack: ["Vue.js", "Laravel", "REST APIs"],
    role: "Frontend Developer at Wowrack Indonesia",
    thumbnail_url: "/images/projects/neucloud.jpg",
    live_url: "https://portal.neucloud.id/",
    is_featured: true,
    content: `
      <h2 class="text-2xl font-display text-primary mb-4 mt-8">Project Context</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">Neucloud is a white-label cloud application for Telkom Indonesia. It is part of my work at Wowrack Indonesia building and maintaining cloud applications from a shared codebase.</p>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">My Contribution</h2>
      <ul class="list-disc pl-6 text-on-surface-variant mb-6 space-y-3 leading-relaxed">
        <li>Develop and maintain the frontend for the Telkom Indonesia variant of the cloud application.</li>
        <li>Work within the shared codebase used by multiple cloud application variants.</li>
        <li>Implement API-connected interfaces as part of the Wowrack cloud application development team.</li>
      </ul>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">What This Work Involved</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">The central engineering focus is supporting a customer-specific application while sharing the underlying code with other cloud products. My contribution is frontend development and maintenance within that shared application structure.</p>
    `,
    gallery: []
  },
  {
    id: "4",
    title: "Wowrack Cloud (Seattle Cloud)",
    slug: "wowrack-cloud",
    description: "Building and maintaining the frontend of Wowrack Cloud for US customers as part of a shared white-label cloud application codebase.",
    tech_stack: ["Vue.js", "Laravel", "REST APIs"],
    role: "Frontend Developer at Wowrack Indonesia",
    thumbnail_url: "/images/projects/wowrack.jpg",
    live_url: "https://cp.serverstadium.com/",
    is_featured: false,
    content: `
      <h2 class="text-2xl font-display text-primary mb-4 mt-8">Project Context</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">Wowrack Cloud serves Wowrack customers in the United States. It is another white-label cloud application I work on at Wowrack Indonesia, alongside Neucloud and the Cloudraya ecosystem.</p>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">My Contribution</h2>
      <ul class="list-disc pl-6 text-on-surface-variant mb-6 space-y-3 leading-relaxed">
        <li>Build and maintain frontend functionality for the US customer application.</li>
        <li>Use the shared cloud application codebase to support this product variant.</li>
        <li>Connect frontend interfaces to backend APIs as part of the wider cloud application development work.</li>
      </ul>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">What This Work Involved</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">This project demonstrates my experience maintaining product variants within a shared codebase. My role centers on the frontend implementation and integration work needed to support the US customer application.</p>
    `,
    gallery: []
  },
  {
    id: "5",
    title: "CK Mama Panel",
    slug: "ck-mama-panel",
    description: "Developed the frontend for CK Mama Panel, enabling customers in Malaysia to order and pay for healthcare and maternity services.",
    tech_stack: ["Vue.js", "Laravel", "Bootstrap 4"],
    role: "Freelance Frontend Developer",
    year: "2022",
    thumbnail_url: "/images/projects/ckmama.jpg",
    live_url: "https://ckbidan.com/",
    is_featured: false,
    content: `
      <h2 class="text-2xl font-display text-primary mb-4 mt-8">Project Context</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">CK Mama Panel is a web application for CK BIDAN Sdn. Bhd. in Selangor, Malaysia. I worked on the project from March to May 2022, building the frontend for customers ordering and paying for healthcare and maternity services.</p>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">My Contribution</h2>
      <ul class="list-disc pl-6 text-on-surface-variant mb-6 space-y-3 leading-relaxed">
        <li>Built the customer-facing application interface using Vue.js and Bootstrap 4 within a Laravel application.</li>
        <li>Implemented frontend views for the service ordering and payment workflows.</li>
      </ul>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">What This Work Involved</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">My contribution was the frontend of the customer service journey: presenting the application interface through which customers could place orders and make payments.</p>
    `,
    gallery: []
  },
  {
    id: "6",
    title: "DJP Banten Landing Page",
    slug: "djp-banten",
    description: "Built a responsive landing page for DJP Banten to guide citizens through tax payment procedures using Bootstrap 4 and custom CSS.",
    tech_stack: ["HTML5", "CSS3", "Bootstrap 4"],
    role: "Freelance Frontend Developer",
    year: "2021",
    thumbnail_url: "/images/projects/djp.jpg",
    live_url: null,
    is_featured: false,
    content: `
      <h2 class="text-2xl font-display text-primary mb-4 mt-8">Project Context</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">This landing page was developed for Direktorat Jenderal Pajak Banten to guide citizens through tax payment procedures. I worked on the frontend from October to December 2021.</p>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">My Contribution</h2>
      <ul class="list-disc pl-6 text-on-surface-variant mb-6 space-y-3 leading-relaxed">
        <li>Developed the responsive page layout using Bootstrap 4.</li>
        <li>Implemented custom CSS for the page presentation.</li>
        <li>Presented tax payment guidance in a web interface intended for citizens.</li>
      </ul>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">What This Work Involved</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">The work focused on an informational interface: turning tax payment guidance into a responsive page that people could read across screen sizes.</p>
    `,
    gallery: []
  },
  {
    id: "7",
    title: "Greenpeace Indonesia - Forest Fires Petition",
    slug: "greenpeace-petition",
    description: "Built a forest fire awareness and petition landing page for Greenpeace Indonesia, with GSAP animations and parallax effects.",
    tech_stack: ["HTML5", "CSS3", "JavaScript", "jQuery", "GSAP"],
    role: "Freelance Frontend Developer",
    year: "2019",
    thumbnail_url: "/images/projects/greenpeace.jpg",
    live_url: null,
    is_featured: false,
    content: `
      <h2 class="text-2xl font-display text-primary mb-4 mt-8">Project Context</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">I developed a forest fire awareness and petition landing page for Greenpeace Indonesia from August to September 2019. The page combined campaign information with animated visual content.</p>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">My Contribution</h2>
      <ul class="list-disc pl-6 text-on-surface-variant mb-6 space-y-3 leading-relaxed">
        <li>Built the landing page using HTML5, CSS3, JavaScript, and jQuery.</li>
        <li>Added animations using GSAP (GreenSock).</li>
        <li>Implemented parallax effects for the campaign page.</li>
      </ul>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">What This Work Involved</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">This project brought together frontend implementation and motion design. My contribution was building the campaign interface and the animation behavior used to present its content.</p>
    `,
    gallery: []
  },
  {
    id: "8",
    title: "Employee Attendance Application",
    slug: "meeber-attendance",
    description: "Developed a Laravel employee attendance application with reports synchronized with biometric fingerprint machines during my internship at Meeber.",
    tech_stack: ["Laravel", "PHP"],
    role: "Frontend Developer Intern",
    year: "2017",
    thumbnail_url: "/images/projects/meeber.jpg",
    live_url: null,
    is_featured: false,
    content: `
      <h2 class="text-2xl font-display text-primary mb-4 mt-8">Project Context</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">During my internship at PT. Meeber Teknologi Indonesia from August to September 2017, I developed a web application for employee attendance reporting.</p>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">My Contribution</h2>
      <ul class="list-disc pl-6 text-on-surface-variant mb-6 space-y-3 leading-relaxed">
        <li>Developed the attendance application using Laravel.</li>
        <li>Implemented employee reports synchronized with biometric fingerprint machines.</li>
      </ul>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">What This Work Involved</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">The application brought attendance records from biometric machines into web-based employee reports. It gave me practical experience building an internal application connected to an operational data source.</p>
    `,
    gallery: []
  },
  {
    id: "9",
    title: "Looprentice",
    slug: "looprentice",
    description: "Built the Looprentice campaign information interface for Telkomsel East Division and integrated its frontend views with native PHP services.",
    tech_stack: ["HTML5", "CSS3", "Bootstrap 4", "PHP"],
    role: "Part-time Frontend Developer",
    year: "2017",
    thumbnail_url: "/images/projects/looprentice.jpg",
    live_url: null,
    is_featured: false,
    content: `
      <h2 class="text-2xl font-display text-primary mb-4 mt-8">Project Context</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">Looprentice was a campaign information application I worked on at PT. Telkomsel East Division from October to December 2017 as a part-time frontend developer.</p>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">My Contribution</h2>
      <ul class="list-disc pl-6 text-on-surface-variant mb-6 space-y-3 leading-relaxed">
        <li>Built the campaign information interface using HTML5, CSS3, and Bootstrap 4.</li>
        <li>Integrated frontend views with native PHP services.</li>
      </ul>

      <h2 class="text-2xl font-display text-primary mb-4 mt-8">What This Work Involved</h2>
      <p class="text-on-surface-variant mb-6 leading-relaxed">My work connected the campaign interface to its PHP services, covering both page implementation and frontend integration rather than a standalone static layout.</p>
    `,
    category: "Web App",
    gallery: []
  }
]
