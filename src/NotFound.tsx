import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FadeInSection } from "./utils/FadeInSection";


export function NotFound() {
    return (
        <div className='flex flex-col items-center justify-center gap-5'>
            <h1 className='font-bold'>
                Not Found
            </h1>

            <FadeInSection delay={1}>
                <img 
                    src="./road.gif" 
                    className="rounded-xl w-[550px] h-[300px] mb-10"
                />
            </FadeInSection>

            <FadeInSection delay={2}>
                <p>
                    This page doesn't exist. Click the button to go to the homepage
                </p>
            </FadeInSection>

            <FadeInSection delay={2}>
                <motion.button
                    className='p-3 rounded-xl bg-stone-100 dark:bg-stone-900'
                    whileHover={{ scale: 1.1 }}
                >
                    <Link 
                        className='text-xs'
                        to="/"
                    >
                        Click to go back
                    </Link>
                </motion.button>
            </FadeInSection>
        </div>
    )
}