import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Building2 } from "lucide-react"

const experiences = [
  {
    id: 1,
    company: "Marine Electricals (India) Ltd.",
    position: "Internship",
    location: "Goa, India", 
    duration: "June 2025 – August 2025",
    type: "Internship",
    description: [
      "Supported the layout and wiring of 5+ marine and industrial control panels, focusing on power distribution, safety interlocks, and component compatibility",
      "Gained practical exposure to industrial automation by shadowing engineers working on PLC-based control panels and HMI interfaces for infrastructure projects"
    ],
    skills: ["Marine Electrical Systems", "PLC Programming", "HMI Interfaces", "Industrial Automation"]
  },
  {
    id: 2,
    company: "Kamal Agro Industries",
    position: "Internship", 
    location: "Uttar Pradesh, India",
    duration: "May 2025 – June 2025",
    type: "Internship",
    description: [
      "Built dashboards with real-time alerts using Python (Flask/Django) and SQL databases to remotely monitor farm equipment status and performance",
      "Developed a basic inventory and sales tracking tool using Excel macros and Python scripts, improving data accuracy and recordkeeping"
    ],
    skills: ["Python", "Flask", "Django", "SQL", "Excel Macros", "Dashboard Development"]
  },
  {
    id: 3,
    company: "Shivam Combines",
    position: "Internship",
    location: "Goa, India",
    duration: "May 2024 – July 2024",
    type: "Internship",
    description: [
      "Collaborated in the design, installation, and testing of 5+ electrical systems including transformers, APFCR panels, LT/HT panels, and pole erection, improving operational efficiency",
      "Gained hands-on experience with circuit breakers, relays, distribution boards, and protective devices while troubleshooting issues and strengthening technical skills"
    ],
    skills: ["Electrical Systems", "APFCR Panels", "Circuit Breakers", "Troubleshooting"]
  },
  {
    id: 4,
    company: "Swanand Consultants and Engineers",
    position: "Internship", 
    location: "Goa, India",
    duration: "May 2023 – July 2023",
    type: "Internship",
    description: [
      "Developed the company's official website from scratch using HTML, CSS, JavaScript, and React, applying responsive design principles and modular components for a dynamic, mobile-friendly experience",
      "Gained hands-on experience with networking protocols (TCP/IP, DHCP, DNS) and basic router configuration",
      "Built an AI-driven employee support chatbot with Python and NLP, resolving 80 percent of repetitive queries and reducing response time"
    ],
    skills: ["React", "HTML/CSS", "JavaScript", "Python", "NLP", "Networking"]
  }
]

export default function Experience() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              My <span className="gradient-text">Experience</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A journey through diverse internships and practical learning experiences in electrical engineering and automation.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-accent-purple transform md:-translate-x-0.5"></div>
            
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div key={exp.id} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full transform md:-translate-x-1.5 z-10 animate-glow-pulse"></div>
                  
                  {/* Content */}
                  <div className={`w-full md:w-1/2 ml-12 md:ml-0 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <Card className="p-6 glass hover:glow smooth-transition">
                      <div className="space-y-4">
                        {/* Header */}
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              {exp.type}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              <Calendar className="w-3 h-3 mr-1" />
                              {exp.duration}
                            </Badge>
                          </div>
                          <h3 className="text-xl font-semibold text-primary">{exp.position}</h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Building2 className="w-4 h-4" />
                              {exp.company}
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {exp.location}
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <div className="space-y-2">
                          {exp.description.map((desc, idx) => (
                            <div key={idx} className="flex gap-2 text-sm text-muted-foreground">
                              <span className="text-primary mt-1.5 flex-shrink-0">•</span>
                              <span>{desc}</span>
                            </div>
                          ))}
                        </div>

                        {/* Skills */}
                        <div className="space-y-2">
                          <span className="text-sm font-medium text-primary">Key Skills:</span>
                          <div className="flex flex-wrap gap-1">
                            {exp.skills.map((skill) => (
                              <Badge key={skill} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary Stats */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 text-center glass">
              <div className="text-2xl font-bold text-primary mb-1">4+</div>
              <div className="text-sm text-muted-foreground">Internships Completed</div>
            </Card>
            <Card className="p-6 text-center glass">
              <div className="text-2xl font-bold text-primary mb-1">50+</div>
              <div className="text-sm text-muted-foreground">Projects Supported</div>
            </Card>
            <Card className="p-6 text-center glass">
              <div className="text-2xl font-bold text-primary mb-1">5+</div>
              <div className="text-sm text-muted-foreground">Industries Explored</div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}