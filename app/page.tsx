import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Home as HomeIcon, Shield, User } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HomeIcon className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold text-gray-900">RealEstate Portal</h1>
          </div>
          <Link href="/login">
            <Button>Get Started</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Find Your Dream Property
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A simple buyer portal for real estate. Sign up, log in, and start saving your favourite properties.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/login">
              <Button size="lg">Sign Up / Login</Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-md">
            <CardHeader>
              <User className="h-8 w-8 text-blue-500 mb-2" />
              <CardTitle>User Authentication</CardTitle>
              <CardDescription>
                Secure JWT-based authentication with email and password
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Register and login securely. Passwords are hashed with bcrypt for maximum security.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader>
              <Heart className="h-8 w-8 text-red-500 mb-2" />
              <CardTitle>Save Favourites</CardTitle>
              <CardDescription>
                Add and manage your favourite properties
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Easily add properties to your favourites list and view them anytime on your dashboard.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader>
              <Shield className="h-8 w-8 text-green-500 mb-2" />
              <CardTitle>Secure & Private</CardTitle>
              <CardDescription>
                Users can only see and modify their own favourites
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Each user has their own private favourites list. Data is protected and isolated.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tech Stack */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">Built With</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {["Next.js 16", "React 19", "TypeScript", "MongoDB", "Tailwind CSS", "shadcn/ui"].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-white rounded-full shadow-sm text-sm font-medium text-gray-700 border"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
