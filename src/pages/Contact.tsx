import { Card } from "@/components/ui/card"
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  MessageCircle,
  Clock,
  Globe
} from "lucide-react"

export default function Contact() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Get In <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              I'm always open to discussing new opportunities, projects, or just having a great conversation about technology.
            </p>
          </div>

          {/* Contact Information */}
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Details */}
              <div className="space-y-8">
                <Card className="p-6 glass">
                  <h3 className="text-lg font-semibold mb-6 text-primary">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/20 smooth-transition">
                      <div className="p-2 rounded-full bg-primary/10 text-primary">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Email</div>
                        <div className="font-medium">rishuuu6625@gmail.com</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/20 smooth-transition">
                      <div className="p-2 rounded-full bg-primary/10 text-primary">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Phone</div>
                        <div className="font-medium">+91 7720868111/7620291672</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/20 smooth-transition">
                      <div className="p-2 rounded-full bg-primary/10 text-primary">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Location</div>
                        <div className="font-medium">Jaipur, India</div>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Social Links */}
                <Card className="p-6 glass">
                  <h3 className="text-lg font-semibold mb-6 text-primary">Connect With Me</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/20 smooth-transition">
                      <div className="p-2 rounded-full bg-primary/10 text-primary">
                        <Github className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">GitHub</div>
                        <div className="font-medium">rishu6625</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/20 smooth-transition">
                      <div className="p-2 rounded-full bg-primary/10 text-primary">
                        <Linkedin className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">LinkedIn</div>
                        <div className="font-medium">Rishabh Bachani</div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Quick Info & Availability */}
              <div className="space-y-8">
                <Card className="p-6 glass">
                  <h3 className="text-lg font-semibold mb-6 text-primary">Quick Info</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-primary" />
                      <div>
                        <div className="text-sm text-muted-foreground">Response Time</div>
                        <div className="font-medium">Within 24 hours</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Globe className="w-4 h-4 text-primary" />
                      <div>
                        <div className="text-sm text-muted-foreground">Time Zone</div>
                        <div className="font-medium">IST (UTC +5:30)</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <MessageCircle className="w-4 h-4 text-primary" />
                      <div>
                        <div className="text-sm text-muted-foreground">Preferred Contact</div>
                        <div className="font-medium">Email / LinkedIn</div>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Availability */}
                <Card className="p-6 glass border-primary/20">
                  <div className="text-center space-y-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full mx-auto animate-pulse"></div>
                    <div className="font-semibold text-primary">Available for Work</div>
                    <div className="text-sm text-muted-foreground">
                      Open to internships, projects, and collaborations
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}