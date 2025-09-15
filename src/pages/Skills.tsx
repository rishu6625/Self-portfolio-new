import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Code2, 
  Wrench, 
  Globe, 
  Users, 
  Zap,
  Database,
  Cpu,
  Palette
} from "lucide-react"

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: [
      { name: "Python", level: 90, description: "Advanced programming for web development and automation" },
      { name: "C", level: 85, description: "System programming and embedded development" },
      { name: "C++", level: 85, description: "Object-oriented programming and system development" },
      { name: "HTML/CSS", level: 90, description: "Modern web development and responsive design" },
      { name: "SQL", level: 80, description: "Database design and query optimization" },
      { name: "JavaScript", level: 85, description: "Frontend development and interactive web applications" }
    ]
  },
  {
    title: "Frameworks & Libraries",
    icon: Wrench,
    skills: [
      { name: "React.js", level: 85, description: "Modern frontend framework for dynamic web applications" },
      { name: "Node.js", level: 80, description: "Backend JavaScript runtime for server development" },
      { name: "Express.js", level: 80, description: "Web application framework for Node.js" },
      { name: "Django", level: 85, description: "Python web framework for robust applications" },
      { name: "MongoDB", level: 75, description: "NoSQL database for flexible data storage" },
      { name: "Tailwind CSS", level: 90, description: "Utility-first CSS framework for rapid styling" }
    ]
  },
  {
    title: "Tools & IDEs",
    icon: Database,
    skills: [
      { name: "VS Code", level: 95, description: "Primary development environment with extensions" },
      { name: "LTspice", level: 80, description: "Circuit simulation and electrical design" },
      { name: "MATLAB", level: 85, description: "Mathematical computing and data analysis" },
      { name: "Arduino IDE", level: 90, description: "Embedded systems development and IoT projects" },
      { name: "KEIL", level: 75, description: "Microcontroller programming and debugging" },
      { name: "Git", level: 90, description: "Version control and collaborative development" }
    ]
  },
  {
    title: "Technical Specializations",
    icon: Cpu,
    skills: [
      { name: "Data Structures & Algorithms", level: 85, description: "Problem solving and optimization" },
      { name: "Operating Systems", level: 80, description: "System architecture and process management" },
      { name: "Database Management", level: 85, description: "DBMS concepts and implementation" },
      { name: "Object-Oriented Programming", level: 90, description: "Design patterns and software architecture" },
      { name: "Data Analytics", level: 80, description: "Data processing and statistical analysis" }
    ]
  },
  {
    title: "Soft Skills",
    icon: Users,
    skills: [
      { name: "Leadership", level: 95, description: "Strategic vision and team management from ACM SIGBED experience" },
      { name: "Collaboration", level: 90, description: "Cross-functional teamwork and communication" },
      { name: "Events and Operations", level: 90, description: "Planning, coordination, and execution of technical events" },
      { name: "Project Management", level: 85, description: "Timeline management and resource allocation" },
      { name: "Team Building", level: 90, description: "Fostering innovation and professional networking" }
    ]
  }
]

const getProgressColor = (level: number) => {
  if (level >= 90) return "bg-green-500"
  if (level >= 80) return "bg-blue-500"
  if (level >= 70) return "bg-yellow-500"
  return "bg-gray-500"
}

export default function Skills() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              My <span className="gradient-text">Skills</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive overview of my technical expertise and professional capabilities.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="space-y-12">
            {skillCategories.map((category, categoryIndex) => (
              <Card key={category.title} className="p-8 glass hover:glow smooth-transition">
                <div className="space-y-6">
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <category.icon className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold text-primary">{category.title}</h2>
                  </div>

                  {/* Skills Grid */}
                  <div className="grid md:grid-cols-2 gap-6">
                    {category.skills.map((skill, skillIndex) => (
                      <div 
                        key={skill.name} 
                        className="space-y-3 p-4 rounded-lg bg-muted/20 hover:bg-muted/30 smooth-transition"
                        style={{ animationDelay: `${(categoryIndex * 0.1) + (skillIndex * 0.05)}s` }}
                      >
                        {/* Skill Header */}
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-foreground">{skill.name}</h3>
                          <Badge variant="outline" className="text-xs">
                            {skill.level}%
                          </Badge>
                        </div>

                        {/* Progress Bar */}
                        <div className="space-y-2">
                          <Progress 
                            value={skill.level} 
                            className="h-2"
                          />
                        </div>

                        {/* Description */}
                        <p className="text-sm text-muted-foreground">
                          {skill.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Skill Summary */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="p-6 text-center glass">
              <Code2 className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold text-primary mb-1">4+</div>
              <div className="text-sm text-muted-foreground">Programming Languages</div>
            </Card>
            <Card className="p-6 text-center glass">
              <Wrench className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold text-primary mb-1">6+</div>
              <div className="text-sm text-muted-foreground">Development Tools</div>
            </Card>
            <Card className="p-6 text-center glass">
              <Zap className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold text-primary mb-1">4+</div>
              <div className="text-sm text-muted-foreground">Technical Specializations</div>
            </Card>
            <Card className="p-6 text-center glass">
              <Users className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold text-primary mb-1">5+</div>
              <div className="text-sm text-muted-foreground">Professional Skills</div>
            </Card>
          </div>

          {/* Skill Development */}
          <div className="mt-20">
            <Card className="p-8 glass">
              <h3 className="text-2xl font-bold mb-6 text-center">
                Continuous <span className="gradient-text">Learning</span>
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-semibold text-primary">Currently Learning</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Machine Learning</Badge>
                    <Badge variant="outline">React.js</Badge>
                    <Badge variant="outline">Cloud Computing</Badge>
                    <Badge variant="outline">Advanced IoT</Badge>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold text-primary">Next Goals</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">AI/ML</Badge>
                    <Badge variant="outline">Blockchain</Badge>
                    <Badge variant="outline">Mobile Development</Badge>
                    <Badge variant="outline">DevOps</Badge>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}