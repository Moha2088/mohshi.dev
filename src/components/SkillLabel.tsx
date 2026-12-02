import { cn } from "cn";
import { ComponentProps, ReactNode } from "react";

interface SkillLabelProps extends ComponentProps<"div"> {
    children: ReactNode
    pulse?: boolean
}

export function SkillLabel(props: SkillLabelProps) {
    const { children, pulse, className, ...rest } = props;

    return (
        <div 
            className={cn("flex gap-3 bg-stone-300 dark:bg-stone-800 px-3 py-1 rounded-2xl", className)}
            {...rest}
        >

            {pulse && <div className="mt-0.5 w-2 h-2 animate-pulse rounded-xl bg-stone-900 dark:bg-white" />}

            <p className="text-[11px] dark:text-stone-300">
                {children}
            </p>
        </div>
    );
}
