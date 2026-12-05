import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Experience from './pages/Experience';
import ScrollToTop from './utils/ScrollToTop';
import { Layout } from './components/Layout';
import About from './pages/About';
import ErrorBoundary from './ErrorBoundary';
import { NotFound } from './NotFound';
import Contact from './pages/Contact';
import Project from './pages/Project';

const pageVariants = {
    initial: {
        opacity: 0,
        y: 20,
    },
    enter: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.4,
            ease: [0.61, 1, 0.88, 1],
        },
    },
    exit: {
        opacity: 0,
        y: 20,
        transition: {
            duration: 0.4,
            ease: [0.61, 1, 0.88, 1],
        },
    },
};

const App = () => {
    const location = useLocation();
    const [showFooter, setShowFooter] = useState(false);
    
    useEffect(() => {
        setShowFooter(false);

        const timer = setTimeout(() => {
            setShowFooter(true);
        }, 1000)

        return () => clearTimeout(timer);
    }, [location.pathname]);

    return (
        <ThemeProvider>
            <Layout>
                <div className="flex flex-col min-h-screen">
                    <Navbar />
                    <main className="grow">
                        <div className="container-width section">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={location.pathname}
                                    initial="initial"
                                    animate="enter"
                                    exit="exit"
                                    variants={pageVariants}
                                    onAnimationComplete={() =>
                                        setShowFooter(true)
                                    }
                                >
                                    <ErrorBoundary
                                        fallback={
                                            <div className="py-24 text-center">
                                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Something went wrong</h2>
                                                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Please try refreshing the page.</p>
                                            </div>
                                        }
                                    >
                                        <Routes location={location}>
                                            <Route path="/" element={<Home />} />
                                            <Route
                                                path="/experience"
                                                element={<Experience />}
                                            />
                                            <Route
                                                path="/about"
                                                element={<About />}
                                            />
                                            <Route
                                                path="/projects"
                                                element={<Project />}
                                             />
                                            <Route
                                                path="/contact"
                                                element={<Contact />}
                                            />
                                            <Route
                                                path='*' 
                                                element={<NotFound />}
                                            />
                                        </Routes>
                                    </ErrorBoundary>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </main>
                    <AnimatePresence>
                        {showFooter && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4 }}
                            >
                                <Footer />
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <ScrollToTop />
                </div>
            </Layout>
        </ThemeProvider>
    );
};

export default App;
