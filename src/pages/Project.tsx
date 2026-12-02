import { ProjectTab, ProjectTabProps } from "../components/ProjectTab"
import { usePageTitle } from "../hooks/usePageTitle"
import { FadeInSection } from "../utils/FadeInSection"

const Project = () => {
    usePageTitle("Projects")

    const projects: ProjectTabProps[] = [
        {
            name: "Planlake",
            description: "A project management tool with agentic AI features to help you plan and execute your projects more efficiently",
            github: "https://github.com/Moha2088/project-frontend",
            link: "N/A",
            skills: ["Hono.js", "Cloudflare Workers", "Supabase", "OpenAI Agents SDK", "Next.js", "TypeScript", "Tanstack Query", "PostgreSQL"]
        },
        {
            name: "Notion Index",
            description: "Web scraper that finds relevant job postings, and writes them to a notion db on a schedule",
            github: "https://github.com/Moha2088/Notion-Index",
            link: "https://github.com/Moha2088/Notion-Index",
            skills: ["Python", "Notion SDK", "BeautifulSoup", "Playwright", "Github Actions"]
        }
    ]

    return (
        <div>
            <FadeInSection>
                <h1 className="text-3xl font-bold mb-10">
                    Projects
                </h1>

                <p>
                    Some of the projects I have worked on
                </p>
            </FadeInSection>

            <FadeInSection delay={1}>
                {projects.map((p) => (
                    <ProjectTab 
                        name={p.name} 
                        description={p.description} 
                        link={p.link} 
                        github={p.github} 
                        skills={p.skills}
                    />
                ))}
            </FadeInSection>
        </div>
    )
}

export default Project