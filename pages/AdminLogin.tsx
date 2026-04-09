import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocation } from "wouter";
import { Mail, Lock, Eye, EyeOff, Shield, AlertCircle } from "lucide-react";
import { toast } from "sonner";

/**
 * AdminLogin Page
 * Design: Civic Modernism - Authority and security focused
 * Features: Admin authentication with enhanced security indicators
 */
export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminCode, setAdminCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password || !adminCode) {
      toast.error("Please fill in all fields");
      return;
    }

    if (adminCode.length !== 6) {
      toast.error("Admin code must be 6 digits");
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast.success(`Welcome back, Admin! Dashboard access granted.`);
      // In a real app, this would authenticate and redirect to admin dashboard
      setLocation("/");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />

      <div className="relative w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left: Hero Image */}
        <div className="hidden lg:flex flex-col justify-center items-center">
          <div className="relative">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663519145989/FhQzvTysMYqmQa3GPM4s4C/admin-dashboard-hero-i8fxFMycjUzyxRKjzRSzyA.webp"
              alt="Admin dashboard illustration"
              className="w-full h-auto rounded-2xl shadow-2xl border border-blue-400/20"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-blue-900/40 to-transparent" />
          </div>
          <div className="mt-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-2">Admin Dashboard</h2>
            <p className="text-blue-200 max-w-sm">
              Manage civic issues, monitor community reports, and track resolution progress across your city.
            </p>
          </div>
        </div>

        {/* Right: Login Form */}
        <div className="flex justify-center">
          <Card className="w-full max-w-md shadow-2xl border border-blue-400/30 bg-gradient-to-br from-blue-900/50 to-blue-800/50 backdrop-blur-xl">
            <CardHeader className="space-y-2 pb-6 border-b border-blue-400/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white text-xl font-bold shadow-lg">
                  🛡
                </div>
                <div>
                  <CardTitle className="text-2xl font-bold text-white">CivicTrack</CardTitle>
                  <CardDescription className="text-blue-300">Admin Portal</CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-6">
              {/* Security Notice */}
              <div className="mb-6 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg flex gap-3">
                <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-amber-100">Secure Access Only</p>
                  <p className="text-xs text-amber-200 mt-1">This portal is for authorized administrators only.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email Field */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold text-blue-100">
                    <div className="flex items-center gap-2 mb-1">
                      <Mail className="w-4 h-4 text-emerald-400" />
                      Admin Email
                    </div>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@civictrack.gov"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="px-4 py-2.5 border border-blue-400/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-blue-900/30 text-white placeholder:text-blue-400/50 transition-all"
                    disabled={isLoading}
                  />
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-semibold text-blue-100">
                    <div className="flex items-center gap-2 mb-1">
                      <Lock className="w-4 h-4 text-emerald-400" />
                      Password
                    </div>
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="px-4 py-2.5 border border-blue-400/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-blue-900/30 text-white placeholder:text-blue-400/50 transition-all pr-10"
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-400 hover:text-blue-200 transition-colors"
                      disabled={isLoading}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Admin Code Field */}
                <div className="space-y-2">
                  <Label htmlFor="adminCode" className="text-sm font-semibold text-blue-100">
                    <div className="flex items-center gap-2 mb-1">
                      <Shield className="w-4 h-4 text-emerald-400" />
                      Admin Code (6 digits)
                    </div>
                  </Label>
                  <Input
                    id="adminCode"
                    type="text"
                    placeholder="000000"
                    value={adminCode}
                    onChange={(e) => setAdminCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    maxLength={6}
                    className="px-4 py-2.5 border border-blue-400/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-blue-900/30 text-white placeholder:text-blue-400/50 transition-all font-mono tracking-widest text-center"
                    disabled={isLoading}
                  />
                  <p className="text-xs text-blue-300">Enter the 6-digit code from your authenticator app</p>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-2.5 rounded-lg transition-all duration-300 transform hover:shadow-lg hover:shadow-emerald-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Verifying...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4" />
                      Access Dashboard
                    </div>
                  )}
                </Button>

                {/* Footer Links */}
                <div className="mt-6 pt-6 border-t border-blue-400/20 flex justify-between text-xs text-blue-300">
                  <a href="#" className="hover:text-emerald-400 transition-colors">
                    Lost Access?
                  </a>
                  <a href="#" className="hover:text-emerald-400 transition-colors">
                    Security Help
                  </a>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
