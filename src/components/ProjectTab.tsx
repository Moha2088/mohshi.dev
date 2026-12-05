import { SkillLabel } from "../components/SkillLabel"

export interface ProjectTabProps {
    name: string
    description: string
    link?: string
    github: string
    skills: string[]
}

export function ProjectTab(props: ProjectTabProps) {
    const { name, description, link, github, skills } = props

    return (
        <div className=" w-96 h-fit mt-10 rounded-2xl transition-colors hover:bg-stone-100 dark:hover:bg-stone-900">
            <div className="p-3 flex flex-col">
                <div className="mb-5">
                    <div>
                        <p className="font-bold">{name}</p>
                    </div>
                </div>

                <div className="text-xs w-50 md:w-auto mb-10">
                    {description}
                </div>

                <div className="flex">
                    <div className="flex gap-3 flex-wrap">
                        {skills.map((s) => (
                            <SkillLabel 
                                key={s}
                            >
                                {s}
                            </SkillLabel>
                        ))}
                    </div>

                    <div className="flex items-end mr-10">
                        <a
                            href={props.github}
                            target="_blank"
                            rel="noopener"
                            className="font-bold hover:underline"
                        > 
                            Github
                        </a>

                        {link &&
                        <a 
                            href={link} 
                            target="_blank" 
                            rel="noopener"
                            className="font-bold hover:underline"
                        >
                            Site
                        </a>
                    }
                    </div>
                </div>
            </div>
        </div>
    )
}