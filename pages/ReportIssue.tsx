import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useLocation } from "wouter";
import { MapPin, Camera, AlertCircle, CheckCircle2, ArrowRight, ArrowLeft, Upload } from "lucide-react";
import { toast } from "sonner";

/**
 * ReportIssue Page
 * Design: Civic Modernism - Progressive disclosure with visual feedback
 * Features: Multi-step issue reporting form with image upload and location selection
 */
export default function ReportIssue() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [issueType, setIssueType] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [city, setCity] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  const issueTypes = [
    { id: "pothole", label: "Pothole / Road Damage", emoji: "🕳️" },
    { id: "streetlight", label: "Broken Street Light", emoji: "💡" },
    { id: "garbage", label: "Garbage / Waste", emoji: "🗑️" },
    { id: "water", label: "Water Supply Issue", emoji: "💧" },
    { id: "drainage", label: "Drainage Problem", emoji: "🌊" },
    { id: "tree", label: "Tree / Vegetation", emoji: "🌳" },
    { id: "traffic", label: "Traffic Signal Issue", emoji: "🚦" },
    { id: "other", label: "Other", emoji: "⚠️" },
  ];

  const indianCities = [
    "Bangalore",
    "Mumbai",
    "Delhi",
    "Hyderabad",
    "Pune",
    "Chennai",
    "Kolkata",
    "Ahmedabad",
    "Jaipur",
    "Lucknow",
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size must be less than 5MB");
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      toast.success("Image uploaded successfully");
    }
  };

  const handleNext = () => {
    if (step === 1 && !issueType) {
      toast.error("Please select an issue type");
      return;
    }
    if (step === 2 && (!title || !description)) {
      toast.error("Please fill in title and description");
      return;
    }
    if (step === 3 && (!location || !city)) {
      toast.error("Please provide location and city");
      return;
    }
    if (step === 4 && (!contactEmail || !contactPhone)) {
      toast.error("Please provide contact information");
      return;
    }
    setStep(step + 1);
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!imageFile) {
      toast.error("Please upload an image of the issue");
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Issue reported successfully! Thank you for helping improve your city.");
      
      // Reset form
      setStep(1);
      setIssueType("");
      setTitle("");
      setDescription("");
      setLocation("");
      setCity("");
      setImageFile(null);
      setImagePreview(null);
      setContactEmail("");
      setContactPhone("");
      
      // Redirect after a brief delay
      setTimeout(() => {
        navigate("/");
      }, 2000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-emerald-50 py-12 px-4">
      {/* Background pattern */}
      <div 
        className="fixed inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663519145989/FhQzvTysMYqmQa3GPM4s4C/civic-pattern-bg-FujEQ8xVAHfe2BuoYs4x6h.webp')`,
          backgroundSize: '400px 400px',
        }}
      />

      <div className="relative max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white text-2xl shadow-lg">
              📍
            </div>
            <h1 className="text-4xl font-bold text-blue-900">Report an Issue</h1>
          </div>
          <p className="text-lg text-blue-700 max-w-2xl mx-auto">
            Help us improve your city by reporting civic issues. Your report helps authorities prioritize and fix problems faster.
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <div key={s} className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                    s < step
                      ? "bg-emerald-500 text-white"
                      : s === step
                      ? "bg-blue-600 text-white ring-2 ring-blue-300"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {s < step ? "✓" : s}
                </div>
                <p className="text-xs text-gray-600 mt-2 text-center">
                  {s === 1 && "Issue Type"}
                  {s === 2 && "Details"}
                  {s === 3 && "Location"}
                  {s === 4 && "Contact"}
                  {s === 5 && "Photo"}
                </p>
              </div>
            ))}
          </div>
          <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-blue-600 transition-all duration-300"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Card */}
        <Card className="shadow-2xl border-0 bg-white">
          <CardHeader className="border-b border-gray-100 pb-6">
            <CardTitle className="text-2xl text-blue-900">
              {step === 1 && "What type of issue are you reporting?"}
              {step === 2 && "Describe the issue"}
              {step === 3 && "Where is the issue located?"}
              {step === 4 && "How can we contact you?"}
              {step === 5 && "Upload a photo"}
            </CardTitle>
            <CardDescription className="text-base text-gray-600">
              {step === 1 && "Select the category that best describes the problem"}
              {step === 2 && "Provide a clear title and detailed description"}
              {step === 3 && "Help us locate the exact spot"}
              {step === 4 && "We'll use this to update you on progress"}
              {step === 5 && "A photo helps verify and prioritize your report"}
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Step 1: Issue Type */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {issueTypes.map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setIssueType(type.id)}
                        className={`p-4 rounded-lg border-2 transition-all text-left ${
                          issueType === type.id
                            ? "border-emerald-500 bg-emerald-50"
                            : "border-gray-200 bg-white hover:border-emerald-300"
                        }`}
                      >
                        <div className="text-2xl mb-2">{type.emoji}</div>
                        <p className="font-semibold text-gray-900">{type.label}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Details */}
              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <Label htmlFor="title" className="text-sm font-semibold text-gray-700 mb-2 block">
                      Issue Title
                    </Label>
                    <Input
                      id="title"
                      placeholder="e.g., Large pothole on Main Street"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description" className="text-sm font-semibold text-gray-700 mb-2 block">
                      Detailed Description
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Describe the issue in detail. What makes it a problem? Is it a safety hazard?"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={5}
                      className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Location */}
              {step === 3 && (
                <div className="space-y-5">
                  <div>
                    <Label htmlFor="city" className="text-sm font-semibold text-gray-700 mb-2 block">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-emerald-600" />
                        City
                      </div>
                    </Label>
                    <select
                      id="city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                    >
                      <option value="">Select your city...</option>
                      {indianCities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="location" className="text-sm font-semibold text-gray-700 mb-2 block">
                      Street Address / Landmark
                    </Label>
                    <Input
                      id="location"
                      placeholder="e.g., Near Central Park, Main Street"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Contact */}
              {step === 4 && (
                <div className="space-y-5">
                  <div>
                    <Label htmlFor="contactEmail" className="text-sm font-semibold text-gray-700 mb-2 block">
                      Email Address
                    </Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      placeholder="your.email@example.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contactPhone" className="text-sm font-semibold text-gray-700 mb-2 block">
                      Phone Number
                    </Label>
                    <Input
                      id="contactPhone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-blue-800">
                      We'll use this information to send you updates about your report and follow-up questions if needed.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 5: Photo Upload */}
              {step === 5 && (
                <div className="space-y-5">
                  {imagePreview ? (
                    <div className="relative">
                      <img
                        src={imagePreview}
                        alt="Issue preview"
                        className="w-full h-64 object-cover rounded-lg border-2 border-emerald-200"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setImageFile(null);
                          setImagePreview(null);
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <label className="border-2 border-dashed border-emerald-300 rounded-lg p-8 text-center cursor-pointer hover:border-emerald-500 hover:bg-emerald-50 transition-all">
                      <div className="flex flex-col items-center gap-3">
                        <Camera className="w-12 h-12 text-emerald-600" />
                        <div>
                          <p className="font-semibold text-gray-900">Click to upload a photo</p>
                          <p className="text-sm text-gray-600">or drag and drop</p>
                        </div>
                        <p className="text-xs text-gray-500">PNG, JPG up to 5MB</p>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-emerald-800">
                      A clear photo helps us verify the issue and prioritize repairs.
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-4 pt-6 border-t border-gray-100">
                {step > 1 && (
                  <Button
                    type="button"
                    onClick={handlePrevious}
                    variant="outline"
                    className="flex-1 py-2.5"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                )}
                {step < 5 && (
                  <Button
                    type="button"
                    onClick={handleNext}
                    className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white py-2.5"
                  >
                    Next
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
                {step === 5 && (
                  <Button
                    type="submit"
                    disabled={isLoading || !imageFile}
                    className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white py-2.5 disabled:opacity-50"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Submitting...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Upload className="w-4 h-4" />
                        Submit Report
                      </div>
                    )}
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Footer Info */}
        <div className="mt-8 text-center text-gray-600">
          <p className="text-sm">
            By reporting, you agree to our{" "}
            <a href="#" className="text-emerald-600 hover:text-emerald-700 font-semibold">
              Terms of Service
            </a>
            {" "}and{" "}
            <a href="#" className="text-emerald-600 hover:text-emerald-700 font-semibold">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
