import { cn } from "cn"
import { ComponentProps, useState } from "react"

interface TextLengthProps extends ComponentProps<"div"> {
    textCount: number
    maxLength: number
    maxLimitReached: boolean
}

export function TextLength({ textCount, maxLength, maxLimitReached, className, ...rest }: TextLengthProps) {
    return (
        <div 
            className={cn(`flex gap-2 ${maxLimitReached ? "text-red-400" : ""}`, className)}
            {...rest}>
            
            <p>
                {textCount}
            </p>

            <p>
                /
            </p>

            <p>
                {maxLength}
            </p>

        </div>
    )
}