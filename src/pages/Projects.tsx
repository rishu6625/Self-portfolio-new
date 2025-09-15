import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Satellite, Cloud } from "lucide-react"
import { User, Calculator, Cpu } from "lucide-react"


const projects = [
  {
    id: 1,
    title: "Smart GPS Tracking System For Vehicles",
    description: "Developed a real-time vehicle tracking system using GPS and GSM modules with 10m accuracy, and integrated an SOS feature for instant emergency alerts.",
    icon: Satellite,
    technologies: ["C++", "Arduino", "GPS Module", "GSM Module"],
    features: [
      "Real-time vehicle tracking system using GPS and GSM modules",
      "GPS accuracy of 10 meters for precise location tracking",
      "Integrated SOS feature for instant emergency alerts",
      "Modular design for easy installation in various vehicle types",
      "Low power consumption for extended battery life"
    ],
    category: "IoT Development",
    status: "Completed",
    highlights: [
      "10m GPS accuracy",
      "SOS emergency alerts",
      "Real-time tracking"
    ]
  },
  {
    id: 2,
    title: "ML-based Automatic Power Factor Correction (APFCR)",
    description: "Developed an ML-powered APFCR system that analyzes load patterns in real-time and optimizes capacitor switching, improving power factor by up to 20% and reducing energy losses.",
    icon: Cloud,
    technologies: ["Python", "Machine Learning", "Embedded C"],
    features: [
      "ML-powered system for analyzing load patterns in real-time",
      "Automatic optimization of capacitor switching",
      "Improved power factor by up to 20%",
      "Significant reduction in energy losses",
      "Real-time monitoring and adaptive learning capabilities"
    ],
    category: "Machine Learning",
    status: "In progress",
    highlights: [
      "20% power factor improvement",
      "Real-time analysis",
      "Energy loss reduction"
    ]
  },
  {
    id: 3,
    title: "Weather Application",
    description: "Developed a responsive React application with 2+ third-party API integrations for real-time weather data, implementing lazy loading and code splitting to reduce initial load time by 40%.",
    icon: Cloud,
    technologies: ["React.js", "RESTful APIs", "CSS3", "HTML5"],
    features: [
      "Responsive React application with modern design",
      "Integration with 2+ third-party APIs for comprehensive weather data",
      "Real-time weather information and forecasting",
      "Lazy loading implementation for optimal performance",
      "Code splitting to reduce initial load time by 40%"
    ],
    category: "Web Development",
    status: "Completed",
    highlights: [
      "40% faster loading",
      "Multi-API integration",
      "Responsive design"
    ]
  },

    {
    id: 4,
    title: "Personal Portfolio Website",
    description: "Designed and developed a responsive portfolio website to showcase projects, skills, and achievements. Built with React.js and Tailwind CSS for fast UI development and smooth navigation.",
    icon: User,
    technologies: ["React.js", "Tailwind CSS", "JavaScript", "HTML5", "CSS3"],
    features: [
      "Fully responsive layout with modern design",
      "Projects and skills showcased dynamically",
      "Smooth scrolling and interactive navigation",
      "SEO-friendly structure for better visibility",
      "Optimized performance with reusable components"
    ],
    category: "Web Development",
    status: "Completed",
    highlights: [
      "Responsive design",
      "Interactive navigation",
      "SEO optimized"
    ]
  },
  {
    id: 5,
    title: "Calci-Pal: All-in-One Calculator",
    description: "Built a multifunctional web-based calculator that supports arithmetic, scientific, and unit conversion operations. Implemented modular design for scalability and enhanced user experience.",
    icon: Calculator,
    technologies: ["JavaScript", "HTML5", "CSS3", "React.js"],
    features: [
      "Basic and scientific calculator functions",
      "Unit conversion for length, weight, and temperature",
      "Clear and minimal user interface",
      "Keyboard input support",
      "Error handling for invalid operations"
    ],
    category: "Web Development",
    status: "Completed",
    highlights: [
      "Multi-purpose calculator",
      "User-friendly design",
      "Scalable architecture"
    ]
  },
  {
    id: 6,
    title: "PWM + Temperature Sensor with Arduino",
    description: "Developed an Arduino-based embedded system integrating PWM motor control with real-time temperature monitoring using DHT11 sensor. Designed for energy-efficient hardware applications.",
    icon: Cpu,
    technologies: ["Arduino", "C/C++", "DHT11 Sensor", "PWM"],
    features: [
      "Real-time temperature monitoring",
      "PWM-based fan/motor speed control",
      "Serial monitor output for debugging",
      "Compact and low-cost hardware design",
      "Scalable for IoT applications"
    ],
    category: "Embedded Systems",
    status: "Completed",
    highlights: [
      "Hardware + software integration",
      "Real-time monitoring",
      "Energy efficient"
    ]
  }


]

export default function Projects() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              My <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Innovative solutions combining hardware and software to solve real-world problems.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="space-y-12">
            {projects.map((project, index) => (
              <Card key={project.id} className="p-8 glass hover:glow smooth-transition">
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Project Info */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Header */}
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg bg-primary/10 text-primary">
                          <project.icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <Badge variant="outline">{project.category}</Badge>
                            <Badge variant="secondary">{project.status}</Badge>
                          </div>
                          <h3 className="text-2xl font-bold text-primary mb-2">
                            {project.title}
                          </h3>
                          <p className="text-muted-foreground">
                            {project.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="space-y-2">
                      <h4 className="font-semibold text-primary">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-primary">Key Features:</h4>
                      <div className="space-y-2">
                        {project.features.map((feature, idx) => (
                          <div key={idx} className="flex gap-2 text-sm text-muted-foreground">
                            <span className="text-primary mt-1 flex-shrink-0">•</span>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Highlights */}
                  <div className="space-y-6">
                    <Card className="p-6 bg-muted/30">
                      <h4 className="font-semibold text-primary mb-4">Project Highlights</h4>
                      <div className="space-y-4">
                        {project.highlights.map((highlight, idx) => (
                          <div key={idx} className="text-center">
                            <div className="text-lg font-bold text-primary">{highlight}</div>
                          </div>
                        ))}
                      </div>
                    </Card>

                    {/* Project Stats */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 rounded-lg bg-primary/5">
                        <div className="text-sm text-muted-foreground">Status</div>
                        <div className="font-semibold text-primary">{project.status}</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-primary/5">
                        <div className="text-sm text-muted-foreground">Category</div>
                        <div className="font-semibold text-primary">{project.category}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          
        </div>
      </div>
    </div>
  )
}