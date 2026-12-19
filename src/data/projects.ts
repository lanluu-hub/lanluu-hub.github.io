export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  technologies: string[];
  repositoryUrl?: string;
  demoUrl?: string;
  websiteUrl?: string;
  overview?: string;
  contributions?: string[];
  implementation?: string[];
  challenges?: {
    title: string;
    description: string;
  }[];
};

export const projects: Project[] = [
  {
    slug: "idx-property-search",
    title: "IDX Exchange Property Search",
    summary:
      "An MLS-style property search application with multi-criteria filtering, server-side pagination, and property detail views.",
    role: "Individual full-stack project · Software Development Engineer Intern",
    technologies: ["React", "JavaScript", "Node.js", "Express", "MySQL"],
    repositoryUrl: "https://github.com/lanluu-hub/IDX_summer_26_project",
    overview:
      "Built an individual full-stack MLS-style property search application during my IDX Exchange internship. Users can filter and sort listings, navigate paginated results, and explore property details, photos, open-house information, and embedded maps.",
    contributions: [
      "Built the React interface for property search and detail views, including loading, error, and empty states.",
      "Implemented Express endpoints backed by parameterized MySQL queries, input validation, allowlisted sorting, and server-side pagination.",
      "Added stale-request protection so older responses could not overwrite newer search results.",
      "Developed 37 backend and 31 frontend automated tests; backend tests used a mocked database.",
    ],
    implementation: [
      "The React frontend communicates with an Express API backed by MySQL. The API supports property search, property details, and open-house information.",
      "Search queries use parameterized values and allowlisted sorting. The server calculates the total result count and uses LIMIT/OFFSET to return a page of matching properties.",
    ],
    challenges: [
      {
        title: "Keeping search results current",
        description:
          "Search requests can finish out of order. Stale-request protection prevents older responses from replacing results from a newer request.",
      },
      {
        title: "Handling dynamic search safely",
        description:
          "Search combines multiple optional filters and user-selected sorting. Input validation, parameterized queries, and allowlisted sort options constrain how user input affects database queries.",
      },
    ],
  },
  {
    slug: "volunteernet",
    title: "VolunteerNet.org",
    summary:
      "Helped nonprofit staff track fulfilled requests, count distinct clients and see which volunteers were assigned to each request.",
    role: "Full-Stack Developer · PSU sponsored capstone · Summer–Fall 2026",
    technologies: ["React", "TypeScript", "Node.js", "Hono", "PostgreSQL"],
    websiteUrl: "https://volunteernet.org/",
    overview:
      "North Plains Volunteer Network connects seniors with volunteers for everyday assistance. Our five-person team inherited the application from an earlier capstone team. I extended the tools administrators use to manage requests and report on the people they serve.",
    contributions: [
      "Added dashboard metrics for fulfilled requests, fulfillment percentage and unique clients served.",
      "Enabled administrators to submit personal service requests and claim open requests.",
      "Displayed assigned volunteer names in request lists and detail views.",
      "Authored three database migrations covering home addresses, driver’s license verification and transportation access policies.",
    ],
    implementation: [
      "I extended React components and Hono API routes and updated database verification scripts for the new address schema. At our final presentation I walked through the system architecture and the lifecycle of a service request.",
    ],
    challenges: [
      {
        title: "Counting people separately from requests",
        description:
          "One client can receive help several times. I used SQL COUNT(DISTINCT ...) to count each client once while keeping the total number of fulfilled requests visible alongside it.",
      },
      {
        title: "Keeping existing volunteer accounts working",
        description:
          "I built a license verification form, API and database support. Requiring verification immediately blocked existing volunteers from seeing transportation requests. The team disabled enforcement while keeping the verification tools available to administrators.",
      },
    ],
  },
  {
    slug: "paint-collection",
    title: "Paint Collection",
    summary:
      "Search saved paints, mix two colors in different proportions, and revisit the recipe behind each blend.",
    role: "Full-stack developer · PSU CS 465P Full Stack Web Development · Fall 2026",
    technologies: [
      "JavaScript", "Node.js", "Express", "MongoDB", "Mongoose", "Pug", "Bootstrap", "Jest",
    ],
    repositoryUrl: "https://github.com/Naton-Cai/fullstack_dev_project",
    demoUrl: "https://fullstack-dev-project.vercel.app/paints",
    overview:
      "Our team built a web app for keeping track of paint colors and mixing recipes. I worked on the path from browsing the collection to choosing ingredients for a new mix.",
    contributions: [
      "Built the shared navigation and responsive collection cards with labeled color swatches, paint names, and hex values.",
      "Connected the search form to the collection controller and distinguished an empty collection from a search with no matches.",
      "Implemented the delete confirmation page and Express handlers, validating paint IDs before database queries.",
      "Updated both mixer inputs so users can switch between saved and custom paints and preview each selection.",
    ],
    implementation: [
      "Express renders Pug templates using paint records from MongoDB. On the detail page, Bootstrap places the color preview beside the recipe on larger screens and stacks them on phones.",
      "I added optional ingredient names to the Mongoose schema so recipes can retain paint names even when two paints share a hex value. Older recipes fall back to numbered labels.",
    ],
    challenges: [
      {
        title: "Showing incomplete or inconsistent recipes",
        description:
          "A saved recipe can contain percentages that add up to more or less than 100%. I used the model’s tolerance to check both directions and kept the values visible alongside a warning. I verified the warning with a 60% and 30% test mix.",
      },
    ],
  },
  {
    slug: "chocan",
    title: "ChocAn Data Center",
    summary:
      "Contributed the central application integration layer, domain models, terminal workflows, and initial SQLite integration to a team-built data center application.",
    role: "Team software engineering project",
    technologies: ["C++", "Make", "SQLite"],
    repositoryUrl: "https://github.com/lanluu-hub/ChocAn_Data_Center",
    overview:
      "A team software engineering project implemented in C++ with SQLite. My work focused on application integration, domain models, and terminal workflows.",
    contributions: [
      "Implemented the central ChocAnSystem application integration layer.",
      "Developed the Member, Provider, and Service domain models.",
      "Implemented Manager and Provider terminal workflows and substantial portions of the Operator terminal.",
      "Contributed initial SQLite integration.",
      "Integrated provider-directory display, formatting, and output.",
    ],
    implementation: [
      "The application uses C++, SQLite, and Make. My contributions connected terminal workflows, domain models, and the central application integration layer.",
    ],
  },
  {
    slug: "string-interpreter",
    title: "String DSL Interpreter",
    summary:
      "A tree-walking interpreter supporting lexical scoping, recursion, closures, runtime type checking, and string-oriented DSL operations.",
    role: "Interpreter project",
    technologies: ["Python", "Lark"],
    repositoryUrl: "https://github.com/lanluu-hub/cs358_project_interp",
    overview:
      "A tree-walking interpreter built with Python and Lark for a string-oriented domain-specific language. The language supports arithmetic, Boolean logic, conditionals, lexical scoping, recursion, closures, and runtime type checking.",
    implementation: [
      "The implementation includes a parser and grammar, AST transformations, and tree-walking evaluation.",
      "Language features combine string-oriented operations with control flow, scoped variables, and recursive functions.",
    ],
  },
];
