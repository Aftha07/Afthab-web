import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import companyLogo from "@assets/image_1754836570011.png";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/company/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, recaptchaToken: "demo-token" }),
      });

      if (response.ok) {
        // Reload the page to trigger auth check
        window.location.reload();
      } else {
        const error = await response.json();
        toast({
          title: "Login Failed",
          description: error.message || "Invalid credentials",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Login Failed", 
        description: "Connection error. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left side - Professional Background */}
      <div className="hidden lg:flex lg:flex-1 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}
          />
          {/* Geometric shapes for depth */}
          <div className="absolute top-20 left-20 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-32 right-32 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-white/5 rotate-45 rounded-lg"></div>
        </div>
        
        <div className="relative z-10 flex flex-col justify-center px-16 py-20 text-white">
          <div className="max-w-lg">
            {/* Professional Company Branding */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-orange-400 rounded-xl flex items-center justify-center mr-4">
                  <div className="w-6 h-6 bg-white rounded-md"></div>
                </div>
                <h1 className="text-3xl font-bold tracking-tight">Second Support</h1>
              </div>
              <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-orange-400 rounded-full mb-8"></div>
            </div>

            <h2 className="text-4xl font-light mb-8 leading-tight">
              Enterprise Financial<br />
              <span className="font-semibold">Management Platform</span>
            </h2>
            
            <p className="text-xl text-slate-300 mb-12 leading-relaxed">
              Streamline your business operations with our comprehensive accounting solution, 
              featuring ZATCA compliance and advanced financial analytics.
            </p>

            {/* Professional Feature List */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">ZATCA Compliance</h4>
                  <p className="text-slate-400 text-sm">Full compliance with Saudi Arabian tax regulations</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 rounded-full bg-orange-500/20 border border-orange-400/30 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Advanced Analytics</h4>
                  <p className="text-slate-400 text-sm">Real-time financial insights and reporting</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Multi-language Support</h4>
                  <p className="text-slate-400 text-sm">Arabic and English with RTL support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Professional Login Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 lg:px-8">
        <div className="w-full max-w-lg">
          {/* Professional Logo and Header */}
          <div className="text-center mb-12">
            <div className="relative inline-block mb-8">
              {/* Logo container with professional styling */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-orange-500 rounded-2xl blur-lg opacity-20 transform scale-110"></div>
                <div className="relative bg-white rounded-2xl p-6 shadow-2xl border border-gray-100">
                  <img 
                    src={companyLogo} 
                    alt="Second Support" 
                    className="h-20 w-auto mx-auto filter drop-shadow-sm"
                  />
                </div>
              </div>
            </div>
            
            <h1 className="text-4xl font-bold text-slate-900 mb-3 tracking-tight">
              Welcome Back
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Sign in to access your financial dashboard
            </p>
          </div>

          {/* Professional Login Card */}
          <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-sm overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-orange-500"></div>
            
            <CardContent className="p-10">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Professional Email Field */}
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
                    Email Address
                  </Label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5 group-focus-within:text-blue-500 transition-colors" />
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@company.com"
                      className="pl-12 h-14 text-lg border-2 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 rounded-xl bg-slate-50 focus:bg-white transition-all duration-200"
                      required
                    />
                  </div>
                </div>

                {/* Professional Password Field */}
                <div className="space-y-3">
                  <Label htmlFor="password" className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
                    Password
                  </Label>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5 group-focus-within:text-blue-500 transition-colors" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your secure password"
                      className="pl-12 pr-12 h-14 text-lg border-2 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 rounded-xl bg-slate-50 focus:bg-white transition-all duration-200"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                {/* Professional Login Button */}
                <Button 
                  type="submit" 
                  className="w-full h-14 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 hover:from-blue-700 hover:via-blue-800 hover:to-blue-900 text-white font-semibold rounded-xl shadow-xl transform transition-all duration-200 hover:scale-[1.02] hover:shadow-2xl text-lg" 
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Authenticating...</span>
                    </div>
                  ) : (
                    "Sign In to Dashboard"
                  )}
                </Button>
              </form>

              {/* Professional Security Notice */}
              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex items-center justify-center space-x-2 text-slate-500">
                  <Lock className="h-4 w-4" />
                  <span className="text-sm font-medium">Enterprise-grade security</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Professional Footer */}
          <div className="mt-8 text-center">
            <p className="text-slate-600">
              Need assistance?{" "}
              <a href="mailto:support@secondsupport.com" className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                Contact Support
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}