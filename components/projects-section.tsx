"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink, Github, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "BidBazaar",
    description:
      "A real-time online bidding platform where users can place bids on products and compete with other users. Features include live bidding, user authentication, and real-time updates.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Mar%2011%2C%202026%2C%2012_17_10%20AM-y9Gz6obKCaBIthfcKKUvJIdyUF9vkU.png",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    liveUrl: "https://bidbazaar.pages.dev/",
    githubUrl: "https://github.com/HARSH182003560",
    featured: true,
  },
  {
    title: "Snappy Real-Time Chat",
    description:
      "A real-time chat application where users can send instant messages and communicate seamlessly. Built with WebSocket technology for instant message delivery.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Mar%2011%2C%202026%2C%2012_17_04%20AM-mdDltBx18mpJHNdimaM2WKDl2mTIKA.png",
    techStack: ["React.js", "Node.js", "Express.js", "Socket.io"],
    liveUrl: null,
    githubUrl: "https://github.com/HARSH182003560",
    featured: true,
  },
]

export function ProjectsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-20 lg:py-32"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">What I&apos;ve built</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              Featured Projects
            </h2>
            <div className="mt-4 w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          {/* Projects Grid */}
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div
                  key={project.title}
                  className={`group relative rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${index * 150 + 200}ms` }}
                >
                  {/* Project Image */}
                  <div className="relative h-48 sm:h-56 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 rounded-full bg-primary-foreground text-primary hover:scale-110 transition-transform"
                        >
                          <ExternalLink className="h-5 w-5" />
                          <span className="sr-only">View Live Demo</span>
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-primary-foreground text-primary hover:scale-110 transition-transform"
                      >
                        <Github className="h-5 w-5" />
                        <span className="sr-only">View Source Code</span>
                      </a>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3">
                      {project.liveUrl && (
                        <Button asChild size="sm" className="flex-1">
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Live Demo
                          </a>
                        </Button>
                      )}
                      <Button asChild variant="outline" size="sm" className={project.liveUrl ? "flex-1" : "w-full"}>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="mr-2 h-4 w-4" />
                          Source Code
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* View More Button */}
            <div className="text-center mt-12">
              <Button asChild variant="outline" size="lg">
                <a
                  href="https://github.com/HARSH182003560"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="mr-2 h-5 w-5" />
                  View More on GitHub
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
