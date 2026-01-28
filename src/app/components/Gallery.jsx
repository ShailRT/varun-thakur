"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "Contemporary Residence",
    category: "Residential",
    image: "/images/projects/project-1.jpg",
    size: "large",
  },
  {
    id: 2,
    title: "Urban Facade Design",
    category: "Commercial",
    image: "/images/projects/project-2.jpg",
    size: "small",
  },
  {
    id: 3,
    title: "Modern Villa Concept",
    category: "Residential",
    image: "/images/projects/project-3.jpg",
    size: "tall",
  },
  {
    id: 4,
    title: "Luxury Apartment Complex",
    category: "Residential",
    image: "/images/projects/project-4.jpg",
    size: "small",
  },
  {
    id: 5,
    title: "Skyline Overview",
    category: "Urban Planning",
    image: "/images/projects/project-5.jpg",
    size: "small",
  },
  {
    id: 6,
    title: "Interior Living Space",
    category: "Interior",
    image: "/images/projects/project-6.jpg",
    size: "large",
  },
  {
    id: 7,
    title: "Corporate Structure",
    category: "Commercial",
    image: "/images/projects/project-7.jpg",
    size: "tall",
  },
  {
    id: 8,
    title: "Minimalist Exterior",
    category: "Residential",
    image: "/images/projects/project-8.jpg",
    size: "small",
  },
  {
    id: 9,
    title: "Architectural Detail",
    category: "Detailing",
    image: "/images/projects/project-9.jpg",
    size: "small",
  },
  {
    id: 10,
    title: "Glass House",
    category: "Residential",
    image: "/images/projects/project-10.jpg",
    size: "large",
  },
  {
    id: 11,
    title: "Community Center",
    category: "Public",
    image: "/images/projects/project-11.jpg",
    size: "small",
  },
  {
    id: 12,
    title: "Office Complex",
    category: "Commercial",
    image: "/images/projects/project-12.jpg",
    size: "small",
  },
  {
    id: 13,
    title: "Modernist Home",
    category: "Residential",
    image: "/images/projects/project-13.jpg",
    size: "large",
  },
  {
    id: 14,
    title: "Landscape Integration",
    category: "Landscape",
    image: "/images/projects/project-14.jpg",
    size: "small",
  },
  {
    id: 15,
    title: "Cantilever House",
    category: "Residential",
    image: "/images/projects/project-15.jpg",
    size: "tall",
  },
  {
    id: 16,
    title: "Suburban Development",
    category: "Urban Planning",
    image: "/images/projects/project-16.jpg",
    size: "large",
  },
];

export default function Gallery() {
  return (
    <section id="work" className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-sans font-bold text-4xl md:text-5xl text-white mb-4 tracking-tight">
            Selected Works
          </h2>
          <div className="w-24 h-1 bg-gold-500"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[400px]">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  // Determine span based on size for a masonry-like feel grid
  const spanClass =
    project.size === "large"
      ? "md:col-span-2"
      : project.size === "tall"
        ? "row-span-2"
        : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`group relative overflow-hidden bg-charcoal-800 ${spanClass}`}
    >
      <div className="absolute inset-0 z-10 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />

      {/* Image */}
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Content Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-8 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <span className="text-gold-500 text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 block mb-2">
          {project.category}
        </span>
        <h3 className="text-2xl font-sans font-bold text-white group-hover:text-gold-100 transition-colors">
          {project.title}
        </h3>
      </div>
    </motion.div>
  );
}
