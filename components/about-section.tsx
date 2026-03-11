"use client"

import { useEffect, useRef, useState } from "react"
import { Code2, Lightbulb, Rocket } from "lucide-react"

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const highlights = [
    {
      icon: Code2,
      title: "Full-Stack Development",
      description: "Building end-to-end web applications with modern technologies",
    },
    {
      icon: Lightbulb,
      title: "Problem Solving",
      description: "Approaching challenges with analytical thinking and creative solutions",
    },
    {
      icon: Rocket,
      title: "Continuous Learning",
      description: "Always exploring new technologies and improving my skills",
    },
  ]

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-muted/30"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2">Get to know me</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              About Me
            </h2>
            <div className="mt-4 w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          {/* Content */}
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6 text-center">
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed text-pretty">
                I am currently pursuing <span className="text-foreground font-medium">MCA from JSS Academy of Technical Education</span>. 
                I completed my <span className="text-foreground font-medium">BSc from Holkar Science College</span>. 
                I am passionate about web development and software engineering.
              </p>
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed text-pretty">
                I enjoy building full-stack applications and learning new technologies. 
                My journey in tech has been driven by curiosity and a desire to create 
                meaningful solutions that make a difference.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid md:grid-cols-3 gap-8 mt-16">
              {highlights.map((item, index) => (
                <div
                  key={item.title}
                  className={`group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${index * 100 + 200}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
