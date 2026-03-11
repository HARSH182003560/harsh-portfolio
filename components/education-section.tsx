"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, Calendar } from "lucide-react"

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "JSS Academy of Technical Education",
    status: "Currently Pursuing",
    year: "2024 - Present",
    description: "Focusing on advanced software development, algorithms, and modern web technologies.",
  },
  {
    degree: "Bachelor of Science (BSc)",
    institution: "Holkar Science College",
    status: "Completed",
    year: "2020 - 2023",
    description: "Built a strong foundation in computer science fundamentals and mathematics.",
  },
]

export function EducationSection() {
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

  return (
    <section
      id="education"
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
            <p className="text-primary font-medium mb-2">My academic journey</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              Education
            </h2>
            <div className="mt-4 w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          {/* Timeline */}
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

              {education.map((item, index) => (
                <div
                  key={item.degree}
                  className={`relative mb-12 last:mb-0 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${index * 200 + 200}ms` }}
                >
                  <div className={`flex flex-col md:flex-row gap-8 md:gap-0 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}>
                    {/* Content */}
                    <div className={`flex-1 md:px-8 pl-12 md:pl-0 ${
                      index % 2 === 0 ? "md:text-right" : "md:text-left"
                    }`}>
                      <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                        <div className={`flex items-center gap-2 mb-2 text-primary ${
                          index % 2 === 0 ? "md:justify-end" : "md:justify-start"
                        }`}>
                          <Calendar className="h-4 w-4" />
                          <span className="text-sm font-medium">{item.year}</span>
                        </div>
                        <h3 className="text-xl font-semibold text-foreground mb-1">
                          {item.degree}
                        </h3>
                        <p className="text-primary font-medium mb-2">
                          {item.institution}
                        </p>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${
                          item.status === "Currently Pursuing"
                            ? "bg-primary/10 text-primary"
                            : "bg-secondary text-secondary-foreground"
                        }`}>
                          {item.status}
                        </span>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Timeline Point */}
                    <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                      <GraduationCap className="h-4 w-4 text-primary-foreground" />
                    </div>

                    {/* Empty space for opposite side */}
                    <div className="hidden md:block flex-1" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
