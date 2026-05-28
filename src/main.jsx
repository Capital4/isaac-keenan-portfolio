import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  Building2,
  ClipboardList,
  ExternalLink,
  Hammer,
  FileText,
  Layers3,
  Mail,
  Map,
  MapPinned,
  Sparkles,
} from "lucide-react";
import "./styles.css";

const filters = [
  "All",
  "GIS",
  "Design",
  "Policy",
  "Fieldwork",
  "Open Data",
  "Spatial Analysis",
];

const projects = [
  {
    title: "Winter Accessibility & Snow Removal Ethics",
    location: "Toronto, Ontario",
    tags: ["GIS", "Policy", "Spatial Analysis"],
    pdfSlug: "winter-accessibility-snow-removal-ethics",
    summary:
      "A GIS and policy analysis exploring how winter sidewalk conditions affect accessibility for older adults and vulnerable populations across Toronto neighbourhoods.",
  },
  {
    title: "Amsterdam Smart City & Open Data",
    location: "Amsterdam, Netherlands",
    tags: ["Open Data", "GIS", "Policy"],
    pdfSlug: "amsterdam-smart-city-open-data",
    summary:
      "A smart city analysis focused on open data systems, urban technology, public participation, and the role of digital infrastructure in sustainable city planning.",
  },
  {
    title: "Inclusive City Reconstruction Framework",
    location: "Urban Resilience & Recovery Planning",
    tags: ["Policy"],
    pdfSlug: "inclusive-city-reconstruction-framework",
    summary:
      "A conceptual reconstruction framework examining equitable urban recovery, community resilience, and inclusive planning responses following major urban incidents.",
  },
  {
    title: "Écho des Bois",
    location: "LeBreton Flats, Ottawa",
    tags: ["Design", "Policy"],
    pdfSlug: "echo-des-bois",
    summary:
      "A collaborative urban design proposal for LeBreton Flats focused on accessibility, Algonquin cultural integration, active transportation, and year-round public space.",
  },
  {
    title: "Étudiants en Lignes Brisées",
    location: "Toronto Waterfront",
    tags: ["Design"],
    pdfSlug: "etudiants-en-lignes-brisees",
    summary:
      "A high-density student residence concept designed for Toronto's waterfront, combining public space, student services, green infrastructure, and deconstructivist urban form.",
  },
  {
    title: "Significant Woodlands Policy Analysis",
    location: "Ottawa, Ontario",
    tags: ["Policy"],
    pdfSlug: "significant-woodlands-policy-analysis",
    summary:
      "A policy analysis examining Ottawa's Significant Woodlands guidelines and the relationship between environmental protection, development pressures, and urban expansion.",
  },
  {
    title: "Ottawa Collision Data Analysis",
    location: "Ottawa, Ontario",
    tags: ["GIS", "Spatial Analysis"],
    pdfSlug: "ottawa-collision-data-analysis",
    summary:
      "A spatial analysis project using collision datasets and GIS mapping to identify traffic safety patterns and high-risk urban areas within Ottawa.",
  },
  {
    title: "Wellington & Booth Urban Analysis",
    location: "Ottawa, Ontario",
    tags: ["Design", "Spatial Analysis"],
    pdfSlug: "wellington-booth-urban-analysis",
    summary:
      "An urban site and mobility analysis examining infrastructure conditions, movement patterns, land use, and spatial relationships surrounding the Wellington and Booth intersection.",
  },
  {
    title: "Urban Alpes",
    location: "Etobicoke, Toronto",
    tags: ["Design", "Spatial Analysis"],
    pdfSlug: "urban-alpes",
    summary:
      "A conceptual urban design and SketchUp visualization project exploring contextual architecture, built form integration, and public space relationships within Etobicoke.",
  },
  {
    title: "Machine-Generated Land Use Evaluation",
    location: "Toronto, Ontario",
    tags: ["GIS", "Open Data", "Spatial Analysis", "Fieldwork"],
    imageSlug: "toronto-urban-growers",
    summary:
      "A GIS research project evaluating machine-generated land-use classifications and comparing spatial data accuracy across multiple urban datasets.",
  },
];

const skillGroups = [
  {
    title: "Spatial Analysis & GIS",
    intro:
      "Experience working with spatial datasets, mapping systems, demographic analysis, and land-use interpretation across academic and applied projects.",
    label: "Tools & Applications",
    items: [
      "QGIS",
      "ArcGIS",
      "Census Mapper",
      "Google MyMaps",
      "Spatial Analysis",
      "Cartography",
      "Demographic Mapping",
      "Open Data Integration",
      "GIS Data Cleaning",
      "Land-Use Analysis",
    ],
  },
  {
    title: "Urban Design & Visualization",
    intro:
      "Experience developing conceptual urban design projects focused on accessibility, built form, public space, and contextual site analysis.",
    label: "Tools & Applications",
    items: [
      "Trimble SketchUp",
      "Trimble Layout",
      "Visual Presentation",
      "Site Analysis",
      "Urban Design Concepts",
      "Spatial Visualization",
      "Layout Preparation",
      "Mapping Layouts",
    ],
  },
  {
    title: "Research, Planning & Policy",
    intro:
      "Experience conducting urban research, policy analysis, and planning studies involving accessibility, infrastructure systems, environmental planning, and community development.",
    label: "Areas of Focus",
    items: [
      "Urban Research",
      "Policy Analysis",
      "Accessibility Studies",
      "Infrastructure Systems",
      "Community Development",
      "Environmental Planning",
      "Open Data Research",
      "Technical Documentation",
      "Stakeholder Outreach",
      "Data Interpretation",
    ],
  },
  {
    title: "Field Operations & Infrastructure Experience",
    intro:
      "Hands-on operational experience across agricultural, construction-adjacent, landscaping, and winter maintenance environments throughout Ontario.",
    label: "Operational Experience",
    items: [
      "Heavy Equipment Operation",
      "Agricultural Operations",
      "Livestock Care",
      "Snow Operations",
      "Excavation Support",
      "Site Observation",
      "Infrastructure Maintenance",
      "Landscaping Operations",
      "Logistics & Coordination",
      "Working in High-Pressure Environments",
    ],
  },
  {
    title: "Professional Strengths",
    intro:
      "A practical, bilingual planning profile that connects analytical research with real field understanding.",
    label: "Strengths",
    items: [
      "Ability to connect analytical research with practical field understanding",
      "Strong adaptability between urban and rural working environments",
      "Experience working independently and within collaborative teams",
      "Bilingual communication in English and French",
      "Strong organizational and problem-solving abilities",
      "Comfortable working in both office and field conditions",
      "Experience communicating with stakeholders, property owners, and community members",
    ],
  },
];

function App() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects = useMemo(() => {
    const filteredProjects =
      activeFilter === "All"
        ? projects
        : projects.filter((project) => project.tags.includes(activeFilter));

    return filteredProjects;
  }, [activeFilter]);

  return (
    <main>
      <nav className="nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Isaac Keenan home">
          <MapPinned size={20} />
          <span>Isaac Keenan</span>
        </a>
        <div className="navLinks">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#resumes">Resumes</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="gridOverlay" aria-hidden="true" />
        <div className="heroMapLayer" aria-hidden="true">
          <span className="mapLine mapLineOne" />
          <span className="mapLine mapLineTwo" />
          <span className="mapLine mapLineThree" />
          <span className="mapPoint mapPointOne" />
          <span className="mapPoint mapPointTwo" />
          <span className="mapPoint mapPointThree" />
        </div>
        <div className="heroContent">
          <p className="eyebrow">Urban Environments Graduate</p>
          <h1>Isaac Keenan</h1>
          <p className="disciplineLine">
            GIS / Urban Design / Rural & Urban Systems / Spatial Analysis
          </p>
          <p className="heroText">
            Bilingual Urban Environments graduate focused on spatial analysis,
            infrastructure systems, accessibility, and the relationship between
            urban and rural landscapes.
          </p>
          <p className="heroText">
            My work explores how infrastructure, mobility, agriculture, and
            public systems shape both urban and rural communities. Through GIS
            mapping, spatial analysis, policy research, and hands-on field
            experience, I aim to better understand the relationship between
            people, land, movement, and the built environment.
          </p>
          <div className="heroActions">
            <a className="primaryButton" href="#work">
              View Projects <ArrowDown size={18} />
            </a>
            <a className="secondaryButton" href="#contact">
              Contact <Mail size={18} />
            </a>
          </div>
        </div>

      </section>

      <section className="section about" id="about">
        <div>
          <h2>Understanding urban and rural infrastructure systems.</h2>
        </div>
        <div className="textStack">
          <p>
            I am a bilingual Urban Environments graduate from the Université de
            l'Ontario Français with a focus on urban and rural infrastructure
            systems, GIS analysis, land-use planning, and accessibility within
            the built environment.
          </p>
          <p>
            My academic and professional work has focused on understanding how
            infrastructure systems shape everyday life across both urban and
            rural environments. Through mapping, spatial analysis, policy
            research, and field observation, I am particularly interested in
            accessibility, mobility, agricultural systems, public infrastructure,
            and equitable community development.
          </p>
          <p>
            My experience includes GIS mapping, urban agriculture research,
            land-use analysis, and visual spatial analysis, alongside hands-on
            field work in excavation, landscaping, snow operations, livestock
            care, and large-scale agricultural operations throughout Ontario.
            This combination has shaped the way I approach planning problems,
            balancing analytical research with practical understanding of how
            infrastructure, land management, and agricultural systems operate on
            the ground.
          </p>
          <div className="interestGrid">
            {[
              "Accessibility and mobility",
              "GIS and spatial analysis",
              "Urban and rural infrastructure systems",
              "Agricultural and environmental planning",
              "Public realm and community design",
              "Open data and smart cities",
              "Human-centred planning approaches",
              "Land-use and regional development",
            ].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section philosophy">
        <div>
          <h2>Understanding communities through systems and experience.</h2>
        </div>
        <div className="textStack">
          <p>
            Communities are shaped by infrastructure, land use, movement, and
            access to essential services. My work focuses on understanding these
            systems spatially, socially, and practically through GIS analysis,
            policy research, urban design, and field observation.
          </p>
          <p>
            I am particularly interested in how infrastructure and planning
            decisions influence accessibility, mobility, and quality of life
            within the built environment. Whether studying winter accessibility
            in Toronto, analyzing spatial datasets, or researching open data
            systems, I am drawn to projects that examine how people experience
            and move through space.
          </p>
          <p>
            My background in agricultural and field operations has also
            influenced the way I approach planning. Working within rural
            environments and large-scale operational systems has given me a
            practical understanding of land, infrastructure maintenance,
            logistics, and environmental conditions. Rather than replacing my
            urban planning interests, this experience has strengthened my
            understanding of how infrastructure and land-use systems operate
            outside of purely theoretical contexts.
          </p>
          <p>
            I believe strong planning requires both analytical understanding and
            practical awareness. GIS analysis, policy research, and design work
            are most effective when grounded in real-world operational knowledge
            and lived experience.
          </p>
        </div>
      </section>

      <section className="section capabilities" id="skills">
        <div>
          <h2>Spatial, design, research, and field experience.</h2>
        </div>
        <div className="skillGrid">
          {skillGroups.map((group, index) => (
            <article className="skillCard" key={group.title}>
              {index === 0 && <Map size={24} />}
              {index === 1 && <Building2 size={24} />}
              {index === 2 && <ClipboardList size={24} />}
              {index === 3 && <Hammer size={24} />}
              {index === 4 && <Sparkles size={24} />}
              <h3>{group.title}</h3>
              <p>{group.intro}</p>
              <h4>{group.label}</h4>
              <div className="skillList">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="resumes">
        <div className="sectionHeader">
          <div>
            <h2>Resume PDFs</h2>
          </div>
        </div>
        <div className="resumeGrid">
          <ResumeCard
            title="Planning & Design Resume"
            description="This resume is intended for urban planning, GIS, design, research, municipal, and policy-related opportunities."
            file="/resumes/planning-resume.pdf"
            previewSlug="planning-resume"
            pages={2}
          />
          <ResumeCard
            title="Fieldwork & Agricultural Resume"
            description="This resume is intended for agricultural, field operations, equipment operation, rural, landscaping, and hands-on infrastructure-related opportunities."
            file="/resumes/field-resume.pdf"
            previewSlug="field-resume"
            pages={2}
          />
        </div>
      </section>

      <section className="section" id="work">
        <div className="sectionHeader">
          <div>
            <h2>Projects</h2>
          </div>
          <div className="filterBar" aria-label="Project filters">
            {filters.map((filter) => (
              <button
                className={activeFilter === filter ? "active" : ""}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="projectGrid">
          {visibleProjects.map((project) => (
            <article className="projectCard" key={project.title}>
              <div className="projectIcon">
                <Layers3 size={22} />
              </div>
              <div>
                <p className="projectMeta">
                  {project.location}
                </p>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </div>
              {(project.pdfSlug || project.imageSlug) && (
                <div className="projectPreview">
                  <p className="previewLabel">Project preview</p>
                  <div className="previewGrid">
                    {[1, 2, 3].map((pageNumber) => (
                      <a
                        href={`/project-previews/${project.pdfSlug || project.imageSlug}/page-${pageNumber}.png?v=2`}
                        key={pageNumber}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img
                        alt={`${project.title} page ${pageNumber} preview`}
                        loading="eager"
                        src={`/project-previews/${project.pdfSlug || project.imageSlug}/page-${pageNumber}.png?v=2`}
                        />
                      </a>
                    ))}
                  </div>
                </div>
              )}
              <div className="tagRow">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="projectNote">
          For deeper context, process notes, or full project materials, please
          reach out directly.
        </p>
      </section>

      <section className="contact" id="contact">
        <div>
          <h2>Contact</h2>
          <p>
            Available for planning, GIS, research, design, and field-based
            opportunities across Ontario.
          </p>
          <p>Ontario, Canada</p>
          <p className="contactLinks">
            <a href="mailto:IBDKeenan@gmail.com">IBDKeenan@gmail.com</a>
            <a
              href="https://www.linkedin.com/in/isaackeenan"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn Profile
            </a>
          </p>
        </div>
        <a className="primaryButton" href="mailto:IBDKeenan@gmail.com">
          <Mail size={18} />
          Email Isaac
        </a>
      </section>
    </main>
  );
}

function ResumeCard({ title, description, file, previewSlug, pages }) {
  return (
    <article className="resumeCard">
      <div className="resumeTop">
        <FileText size={24} />
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
      <div className="resumePreview" tabIndex="0" aria-label={`${title} preview pages`}>
        {Array.from({ length: pages }, (_, index) => {
          const pageNumber = index + 1;
          return (
            <img
              alt={`${title} page ${pageNumber} preview`}
              key={pageNumber}
              src={`/resume-previews/${previewSlug}/page-${pageNumber}.png?v=2`}
            />
          );
        })}
      </div>
      <div className="resumeActions">
        <a href={file} target="_blank" rel="noreferrer">
          <ExternalLink size={18} />
          Open PDF
        </a>
      </div>
    </article>
  );
}

createRoot(document.getElementById("root")).render(<App />);
