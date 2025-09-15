import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Github, Linkedin, Mail, ArrowRight, Download } from "lucide-react"
import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 animated-gradient opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="animate-fade-in-up">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Hi, I'm{" "}
                <span className="gradient-text">Rishabh Bachani</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
                Electrical & Computer Engineering Student passionate about{" "}
                <span className="text-primary font-semibold">innovation</span> and{" "}
                <span className="text-primary font-semibold">technology</span>
              </p>
            </div>
            
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-slide-in-right">
              <Button asChild size="lg" className="group glow">
                <Link to="/projects">
                  View My Work
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 smooth-transition" />
                </Link>
              </Button>

              {/* Resume Download */}
              <a href="/Resume_.pdf" download>
                <Button variant="outline" size="lg" className="group">
                  <Download className="mr-2 h-4 w-4 group-hover:scale-110 smooth-transition" />
                  Download Resume
                </Button>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-4 animate-fade-in-up">
              {/* GitHub */}
              <a
                href="https://github.com/rishu6625"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-12 w-12 rounded-full hover:scale-110 smooth-transition"
                >
                  <Github className="h-5 w-5" />
                </Button>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/rishabh-bachani-36137a255/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-12 w-12 rounded-full hover:scale-110 smooth-transition"
                >
                  <Linkedin className="h-5 w-5" />
                </Button>
              </a>

              {/* Gmail */}
              <a href="mailto:rishuuu6625@gmail.com">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-12 w-12 rounded-full hover:scale-110 smooth-transition"
                >
                  <Mail className="h-5 w-5" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="p-8 text-center glass hover:glow smooth-transition">
              <div className="text-3xl font-bold text-primary mb-2">8.03</div>
              <div className="text-sm text-muted-foreground">CGPA</div>
            </Card>
            <Card className="p-8 text-center glass hover:glow smooth-transition">
              <div className="text-3xl font-bold text-primary mb-2">4+</div>
              <div className="text-sm text-muted-foreground">Internships</div>
            </Card>
            <Card className="p-8 text-center glass hover:glow smooth-transition">
              <div className="text-3xl font-bold text-primary mb-2">3+</div>
              <div className="text-sm text-muted-foreground">Major Projects</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Skills */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-12">
              Core <span className="gradient-text">Technologies</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                "Python",
                "C++",
                "JavaScript",
                "React.js",
                "Django",
                "MongoDB",
                "Arduino",
                "MATLAB",
              ].map((skill, index) => (
                <Card
                  key={skill}
                  className="p-6 glass hover:scale-105 smooth-transition"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="font-semibold text-primary">{skill}</div>
                </Card>
              ))}
            </div>
            <div className="mt-8">
              <Button asChild variant="outline">
                <Link to="/skills">View All Skills</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
