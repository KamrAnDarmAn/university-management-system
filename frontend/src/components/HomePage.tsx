import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Moon, Sun, GraduationCap, Users, BookOpen, Award, Zap, Shield, Smartphone, Globe } from 'lucide-react';
import universityLogo from '../assets/8994e0da-2179-44e6-b14e-8fbaac0ed7a5.png';

interface HomePageProps {
    onLoginClick: () => void;
    onThemeToggle: () => void;
    isDarkMode: boolean;
}

export function HomePage({ onLoginClick, onThemeToggle, isDarkMode }: HomePageProps) {
    const features = [
        {
            icon: <GraduationCap className="h-8 w-8" />,
            title: "Student Portal",
            description: "Access results, attendance, fees, and academic resources",
            badge: "Core Feature"
        },
        {
            icon: <Users className="h-8 w-8" />,
            title: "Faculty Management",
            description: "Comprehensive faculty profiles and performance tracking",
            badge: "Essential"
        },
        {
            icon: <BookOpen className="h-8 w-8" />,
            title: "Academic Management",
            description: "Complete course and curriculum management system",
            badge: "Core Feature"
        },
        {
            icon: <Award className="h-8 w-8" />,
            title: "Alumni Network",
            description: "Connect with graduates and build professional networks",
            badge: "Community"
        },
        {
            icon: <Zap className="h-8 w-8" />,
            title: "AI-Powered Insights",
            description: "Predictive analytics and intelligent recommendations",
            badge: "Advanced"
        },
        {
            icon: <Shield className="h-8 w-8" />,
            title: "Secure Payments",
            description: "Multi-gateway payment system with complete security",
            badge: "Essential"
        },
        {
            icon: <Smartphone className="h-8 w-8" />,
            title: "Mobile-First Design",
            description: "Responsive design optimized for all devices",
            badge: "Modern"
        },
        {
            icon: <Globe className="h-8 w-8" />,
            title: "Global Standards",
            description: "GDPR compliant with international security standards",
            badge: "Security"
        }
    ];

    const departments = [
        "Computer Science & Engineering", "Electrical & Electronic Engineering",
        "Mechanical Engineering", "Civil Engineering", "Law", "Business Administration",
        "Bangla", "Pharmacy", "English", "Textile Engineering"
    ];

    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="bg-background/80 backdrop-blur-md border-b sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <img src={universityLogo} alt="University" className="h-12 w-auto" />
                        <div>
                            <h1 className="text-lg font-bold">University</h1>
                            <p className="text-sm text-muted-foreground">Knowledge for Innovation and Change</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={onThemeToggle}
                            className="relative"
                        >
                            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                        </Button>
                        <Button onClick={onLoginClick} className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                            Login Portal
                        </Button>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-4 bg-gradient-to-br from-blue-50 via-green-50 to-purple-50 dark:from-blue-950 dark:via-green-950 dark:to-purple-950">
                <div className="container mx-auto text-center">
                    <div className="max-w-4xl mx-auto">
                        <Badge className="mb-6 bg-gradient-to-r from-green-100 to-blue-100 text-green-800 dark:from-green-900 dark:to-blue-900 dark:text-green-200">
                            🚀 All-in-One University Management Platform
                        </Badge>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-green-600 to-purple-600 bg-clip-text text-transparent">

                        </h1>
                        <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-3xl mx-auto">
                            Experience the future of university management with our comprehensive, AI-powered platform designed for students, faculty, and administrators.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button
                                size="lg"
                                onClick={onLoginClick}
                                className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-lg px-8 py-6"
                            >
                                Access Your Portal
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="text-lg px-8 py-6 border-2"
                            >
                                Learn More
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 px-4">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Comprehensive University Ecosystem
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Everything you need to manage a modern university, from student services to research tracking
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => (
                            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20">
                                <CardHeader className="pb-4">
                                    <div className="flex items-start justify-between">
                                        <div className="p-3 rounded-lg bg-gradient-to-br from-blue-100 to-green-100 dark:from-blue-900 dark:to-green-900 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                                            {feature.icon}
                                        </div>
                                        <Badge variant="secondary" className="text-xs">
                                            {feature.badge}
                                        </Badge>
                                    </div>
                                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">{feature.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Departments */}
            <section className="py-20 px-4 bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-900">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            All Departments Covered
                        </h2>
                        <p className="text-xl text-muted-foreground">
                            Comprehensive management for every faculty and department
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-3">
                        {departments.map((dept, index) => (
                            <Badge
                                key={index}
                                variant="outline"
                                className="text-sm py-2 px-4 hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                            >
                                {dept}
                            </Badge>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 px-4">
                <div className="container mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <h3 className="text-3xl md:text-4xl font-bold text-green-600 mb-2">15,000+</h3>
                            <p className="text-muted-foreground">Active Students</p>
                        </div>
                        <div>
                            <h3 className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">800+</h3>
                            <p className="text-muted-foreground">Faculty Members</p>
                        </div>
                        <div>
                            <h3 className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">50+</h3>
                            <p className="text-muted-foreground">Departments</p>
                        </div>
                        <div>
                            <h3 className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">99.9%</h3>
                            <p className="text-muted-foreground">Uptime</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-gradient-to-r from-green-600 to-blue-600 text-white">
                <div className="container mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Ready to Experience the Future?
                    </h2>
                    <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                        Join thousands of students, faculty, and staff who are already using NorthEdge Portal for seamless university management.
                    </p>
                    <Button
                        size="lg"
                        onClick={onLoginClick}
                        className="bg-white text-green-600 hover:bg-gray-100 text-lg px-8 py-6"
                    >
                        Get Started Today
                    </Button>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-4 bg-background border-t">
                <div className="container mx-auto">
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <div className="flex items-center space-x-4 mb-4 md:mb-0">
                            <img src={universityLogo} alt="University" className="h-10 w-auto" />
                            <div>
                                <p className="font-semibold">University</p>
                                <p className="text-sm text-muted-foreground">Knowledge for Innovation and Change</p>
                            </div>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            © 2024 University. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}