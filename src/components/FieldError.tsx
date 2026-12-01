interface FieldErrorLabelProps {
    message: string | undefined
}

export function FieldError({ message }: FieldErrorLabelProps) {
    return (
        <div className="flex gap-3 rounded-xl p-1.5">
            <div>
                <svg
                    xmlns="http://www.w3.org/2000/svg" 
                    width="12" 
                    height="12" 
                    viewBox="0 0 24 24"
                    fill="none" 
                    stroke="#ff6467" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="mt-1 lucide  lucide-circle-exclamation-point preview-icon"
                >
                    <circle 
                        cx="12" 
                        cy="12" 
                        r="10"
                    />
                        
                    <line 
                        x1="12" 
                        x2="12" 
                        y1="8" 
                        y2="12"
                    />
                    
                    <line 
                        x1="12" 
                        x2="12.01" 
                        y1="16"
                        y2="16"
                    />
                </svg>
            </div>
            
            <div>
                <p className="font-bold text-red-400 text-[12px]">
                    {message}
                </p>
            </div>
        </div>
    )
}