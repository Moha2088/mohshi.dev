import { SkillLabel } from './SkillLabel';

export interface ExperienceTabProps {
    id?: number;
    duration: string;
    position: string;
    company: string;
    text: string;
    skills: string[];
}

export function ExperienceTab(props: ExperienceTabProps) {
    const { duration, text, position, company, skills } = props;

    return (
        <div className=" w-96 h-fit rounded-2xl transition-colors hover:bg-stone-100 dark:hover:bg-stone-900">
            <div className="p-3 flex flex-col">
                <div className="mb-5">
                    <div>
                        <p className="font-bold">{position}</p>
                    </div>

                    <div className="font-bold">{company}</div>

                    <div className="text-xs">{duration}</div>
                </div>

                <div className="text-xs w-50 md:w-auto mb-10">
                    {text}
                </div>

                <div className="flex gap-3 flex-wrap">
                    {skills.map((s) => (
                        <SkillLabel key={s}>
                            {s}
                        </SkillLabel>
                    ))}
                </div>
            </div>
        </div>
    );
}
