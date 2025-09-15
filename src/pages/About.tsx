import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="gradient-text">Me</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A passionate engineering student with a drive for innovation and continuous learning.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Bio */}
            <div className="lg:col-span-2 space-y-8">
              <Card className="p-8 glass">
                <h2 className="text-2xl font-semibold mb-4 text-primary">My Journey</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                  <p>
                    I'm Rishabh Bachani, currently pursuing B.Tech in Electrical and Computer Engineering 
                    at Manipal University Jaipur with a CGPA of 8.03. My journey in technology began with 
                    a curiosity about how electrical systems work and has evolved into a passion for 
                    innovation and problem-solving.
                  </p>
                  <p>
                    Throughout my academic journey, I've gained hands-on experience through multiple 
                    internships across various industries, from marine electrical systems to agricultural 
                    technology. Each experience has shaped my understanding of real-world engineering 
                    challenges and solutions.
                  </p>
                  <p>
                    As Head of Events at ACM SIGBED, I've developed strong leadership skills and learned 
                    the importance of strategic planning and team collaboration. This role has taught me 
                    how to drive innovation while fostering meaningful professional relationships.
                  </p>
                </div>
              </Card>

              {/* Education */}
              <Card className="p-8 glass">
                <h2 className="text-2xl font-semibold mb-6 text-primary">Education</h2>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-6">
                    <h3 className="text-lg font-semibold">B.Tech Electrical and Computer Engineering</h3>
                    <p className="text-muted-foreground">Manipal University Jaipur</p>
                    <div className="flex justify-between items-center mt-2">
                      <Badge variant="secondary">CGPA: 8.03</Badge>
                      <span className="text-sm text-muted-foreground">September 2022 - June 2026</span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Leadership */}
              <Card className="p-8 glass">
                <h2 className="text-2xl font-semibold mb-6 text-primary">Leadership Experience</h2>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-6">
                    <h3 className="text-lg font-semibold">Head of Events</h3>
                    <p className="text-muted-foreground">ACM SIGBED, Rajasthan</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-sm text-muted-foreground">June 2023 - May 2024</span>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">
                      Mastered strategic leadership, driving collaborative teams towards excellence. 
                      Cultivated a strategic vision aligning events with organizational goals, 
                      fostering innovation and meaningful networking environments.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Contact Info */}
              <Card className="p-6 glass">
                <h3 className="text-lg font-semibold mb-4 text-primary">Contact Info</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Phone:</span>
                    <div>+91 7720868111</div>
                  </div>
                    <div>
                      <span className="text-muted-foreground">Email:</span>
                      <div>rishuuu6625@gmail.com</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">LinkedIn:</span>
                      <div>Rishabh Bachani</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">GitHub:</span>
                      <div>rishu6625</div>
                    </div>
                </div>
              </Card>

              {/* Languages */}
              <Card className="p-6 glass">
                <h3 className="text-lg font-semibold mb-4 text-primary">Languages</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>English</span>
                    <Badge variant="outline">Fluent</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Hindi</span>
                    <Badge variant="outline">Native</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Konkani</span>
                    <Badge variant="outline">Fluent</Badge>
                  </div>
                </div>
              </Card>

              {/* Interests */}
              <Card className="p-6 glass">
                <h3 className="text-lg font-semibold mb-4 text-primary">Interests</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">IoT Development</Badge>
                  <Badge variant="secondary">Automation</Badge>
                  <Badge variant="secondary">Leadership</Badge>
                  <Badge variant="secondary">Innovation</Badge>
                  <Badge variant="secondary">Team Building</Badge>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}