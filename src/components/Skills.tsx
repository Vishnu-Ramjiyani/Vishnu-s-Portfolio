import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout, Server, Database, Settings, Code2 } from 'lucide-react';

interface SkillCategory {
    id: string;
    title: string;
    icon: React.ReactNode;
    skills: string[];
}

const skillCategories: SkillCategory[] = [
    {
        id: 'frontend',
        title: 'Front-End',
        icon: <Layout className="w-5 h-5" />,
        skills: ['React.js', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Tailwind CSS', 'Material UI (MUI)', 'Bootstrap', 'Next.js & Vite'],
    },
    {
        id: 'backend',
        title: 'Back-End',
        icon: <Server className="w-5 h-5" />,
        skills: ['Java', 'Spring Boot', 'REST APIs', 'Swagger / OpenAPI'],
    },
    {
        id: 'database',
        title: 'Databases',
        icon: <Database className="w-5 h-5" />,
        skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'DBeaver'],
    },
    {
        id: 'tools',
        title: 'Tools',
        icon: <Settings className="w-5 h-5" />,
        skills: ['Git & GitHub', 'Postman', 'Swagger UI', 'IntelliJ & VS Code', 'Eclipse IDE'],
    },
    {
        id: 'languages',
        title: 'Languages',
        icon: <Code2 className="w-5 h-5" />,
        skills: ['Java', 'JavaScript', 'Python', 'PHP'],
    }
];

const Skills: React.FC = () => {
    const [activeTab, setActiveTab] = useState('frontend');

    const activeCategory = skillCategories.find(cat => cat.id === activeTab) || skillCategories[0];

    return (
        <section id="skills" className="py-20 relative">
            <div className="max-w-6xl mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-black mb-12 text-center font-serif text-outline-active"
                >
                    Technical <span className="text-brand-primary text-outline-active">Skills</span>
                </motion.h2>

                {/* Categories Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {skillCategories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveTab(category.id)}
                            className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold border transition-all duration-300 hover:-translate-y-0.5 ${
                                activeTab === category.id
                                    ? 'bg-brand-primary border-brand-primary text-white shadow-glow'
                                    : 'bg-brand-accent/5 border-brand-accent/10 text-brand-accent hover:bg-brand-primary/10 hover:border-brand-primary/30'
                            }`}
                        >
                            {category.icon}
                            {category.title}
                        </button>
                    ))}
                </div>

                {/* Skills Grid */}
                <div className="glass-panel p-8 md:p-12 rounded-[2rem] shadow-xl min-h-[280px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="flex flex-wrap gap-4 justify-center"
                        >
                            {activeCategory.skills.map((skill, index) => (
                                <motion.div
                                    key={skill}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3, delay: index * 0.06 }}
                                    whileHover={{ scale: 1.08, y: -4 }}
                                    className="px-6 py-3 bg-brand-accent/5 hover:bg-brand-primary/15 border border-brand-accent/15 dark:border-brand-accent/10 hover:border-brand-primary/40 rounded-2xl text-brand-accent font-serif font-bold text-lg transition-colors duration-300 cursor-default shadow-sm hover:shadow-glow"
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default Skills;
