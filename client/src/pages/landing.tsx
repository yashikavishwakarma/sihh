import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Bot, Shield, BarChart3, CheckCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Leaf className="text-primary-foreground" size={20} />
            </div>
            <div>
              <h1 className="text-xl font-bold">KrishiRakshak</h1>
              <p className="text-xs text-muted-foreground">कृषि सुरक्षा | Precision Agriculture</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <Button variant="ghost" data-testid="button-login">Login</Button>
            </Link>
            <Link href="/signup">
              <Button data-testid="button-signup">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold mb-6 text-foreground">
              Intelligent Pesticide Management
              <span className="block text-primary mt-2">AI द्वारा संचालित | Powered by AI</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              सटीक छिड़काव तकनीक के साथ अपनी खेती में क्रांति लाएं। 
              Detect plant infections early, reduce pesticide waste, and boost crop yields 
              with our smart agricultural system. | पौधों के संक्रमण का जल्दी पता लगाएं, कीटनाशक की बर्बादी कम करें।
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button size="lg" className="min-w-48" data-testid="button-get-started">
                  Start Farming Smart
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="min-w-48" data-testid="button-learn-more">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Choose KrishiRakshak? | KrishiRakshak क्यों चुनें?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              हमारा बुद्धिमान सिस्टम AI-संचालित पहचान को सटीक छिड़काव के साथ जोड़कर 
              टिकाऊ कृषि समाधान प्रदान करता है। | Our intelligent system combines AI-powered detection with precision spraying.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Bot className="text-primary" size={24} />
                </div>
                <CardTitle className="text-lg">Smart Bot Integration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  वास्तविक समय में खेत की निगरानी और स्वचालित कीटनाशक छिड़काव के लिए ड्रोन कनेक्ट करें।
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-accent" size={24} />
                </div>
                <CardTitle className="text-lg">AI Disease Detection</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  उन्नत AI एल्गोरिदम 94% सटीकता के साथ पौधों की बीमारियों और संक्रमण का पता लगाते हैं।
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="text-secondary" size={24} />
                </div>
                <CardTitle className="text-lg">Data Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  फसल स्वास्थ्य को ट्रैक करने और उपचार को अनुकूलित करने के लिए व्यापक एनालिटिक्स डैशबोर्ड।
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Leaf className="text-primary" size={24} />
                </div>
                <CardTitle className="text-lg">Eco-Friendly</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  फसल की गुणवत्ता और उपज बनाए रखते हुए कीटनाशक के उपयोग को 76% तक कम करें।
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                टिकाऊ कृषि को सरल बनाया गया | Sustainable Agriculture Made Simple
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                बुद्धिमान स्वचालन के साथ अपने कृषि कार्यों को बदलें जो आपकी फसलों और पर्यावरण दोनों की सुरक्षा करता है। 
                हमारा सिस्टम केवल वहीं और तभी सटीक कीटनाशक छिड़काव सुनिश्चित करता है जब आवश्यक हो।
              </p>
              
              <div className="space-y-4">
                {[
                  "76% कीटनाशक बर्बादी में कमी | 76% reduction in pesticide waste",
                  "94% संक्रमण पहचान सटीकता | 94% infection detection accuracy", 
                  "वास्तविक समय फसल स्वास्थ्य निगरानी | Real-time crop health monitoring",
                  "स्वचालित उपचार सुझाव | Automated treatment recommendations",
                  "प्रति सीजन ₹50,000 तक की बचत | Cost savings up to ₹50,000 per season"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="text-primary" size={20} />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">15,000+</div>
                <div className="text-muted-foreground mb-6">किसान KrishiRakshak का उपयोग कर रहे हैं | Farmers Using KrishiRakshak</div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-card rounded-lg p-4">
                    <div className="text-2xl font-bold text-accent">247L</div>
                    <div className="text-sm text-muted-foreground">कीटनाशक बचाया गया</div>
                  </div>
                  <div className="bg-card rounded-lg p-4">
                    <div className="text-2xl font-bold text-secondary">98.5%</div>
                    <div className="text-sm text-muted-foreground">अपटाइम</div>
                  </div>
                </div>
                
                <Link href="/signup">
                  <Button className="w-full" data-testid="button-join-farmers">
                    हजारों स्मार्ट किसानों से जुड़ें | Join Thousands of Smart Farmers
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Leaf className="text-primary-foreground" size={16} />
              </div>
              <span className="font-bold text-lg">KrishiRakshak</span>
            </div>
            <p className="text-muted-foreground mb-4">
              टिकाऊ कृषि के लिए बुद्धिमान कीटनाशक छिड़काव प्रणाली | Intelligent pesticide sprinkling system for sustainable agriculture
            </p>
            <div className="flex justify-center space-x-6">
              <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                सहायता संपर्क | Contact Support
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
