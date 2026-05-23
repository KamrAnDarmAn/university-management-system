import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
    LogOut, Moon, Sun, User, BookOpen, CreditCard, FileText,
    Bell, Award, Calendar, Download, CheckCircle, AlertCircle,
    TrendingUp, Users, MessageSquare, Star, Trophy, Target
} from 'lucide-react';
import universityLogo from '../assets/8994e0da-2179-44e6-b14e-8fbaac0ed7a5.png';
import studentAvatar from '../assets/651002f6876413a3b201123bf1660ae20713e019.png';
import { useSession } from '../store/useSession';
import { PayFeeForm, RequestCertificateForm, UpdateProfileForm } from './forms';

export function StudentDashboard() {
    const session = useSession();
    const studentProfile = session.user as {
        id?: string;
        fullName?: string;
        user?: { email?: string };
    } | null;
    const studentDbId = studentProfile?.id ?? '';
    const onLogout = () => session.logout();
    const isDarkMode = false;
    const onThemeToggle = () => {};
    const [activeNotifications, setActiveNotifications] = useState(3);

    // Mock student data
    const studentData = {
        name: "MD Alvi Hasan Emon",
        id: "ST2024001",
        department: "Computer Science & Engineering",
        semester: "Spring 2024",
        cgpa: 3.75,
        credits: 128,
        avatar: studentAvatar,
        year: "Final Year"
    };

    const results = [
        { course: "CSE401: Software Engineering", grade: "A-", credits: 3, gpa: 3.7 },
        { course: "CSE402: Database Systems", grade: "A", credits: 3, gpa: 4.0 },
        { course: "CSE403: Computer Networks", grade: "B+", credits: 3, gpa: 3.3 },
        { course: "CSE404: AI & Machine Learning", grade: "A", credits: 3, gpa: 4.0 },
    ];

    const fees = [
        { type: "Semester Fee", amount: 45000, status: "paid", dueDate: "Jan 15, 2024" },
        { type: "Exam Fee", amount: 5000, status: "pending", dueDate: "Mar 1, 2024" },
        { type: "Library Fee", amount: 2000, status: "paid", dueDate: "Feb 1, 2024" },
        { type: "Lab Fee", amount: 8000, status: "pending", dueDate: "Mar 15, 2024" },
    ];

    const notices = [
        { title: "Mid-term Exam Schedule", date: "Feb 25, 2024", urgent: true },
        { title: "Course Registration Opens", date: "Feb 20, 2024", urgent: false },
        { title: "Career Fair 2024", date: "Mar 5, 2024", urgent: false },
        { title: "Scholarship Applications", date: "Feb 28, 2024", urgent: true },
    ];

    const achievements = [
        { title: "Dean's List", description: "Achieved 3.7+ CGPA", icon: <Trophy className="h-5 w-5" /> },
        { title: "Perfect Attendance", description: "95%+ attendance rate", icon: <Target className="h-5 w-5" /> },
        { title: "Research Excellence", description: "Published 2 papers", icon: <Star className="h-5 w-5" /> },
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-background/80 backdrop-blur-md border-b sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <img src={universityLogo} alt="University" className="h-10 w-auto" />
                        <div>
                            <h1 className="font-bold">Student Portal</h1>
                            <p className="text-sm text-muted-foreground">Welcome back, {studentData.name}</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Button variant="ghost" size="icon" className="relative">
                            <Bell className="h-5 w-5" />
                            {activeNotifications > 0 && (
                                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-red-500">
                                    {activeNotifications}
                                </Badge>
                            )}
                        </Button>
                        <Button variant="ghost" size="icon" onClick={onThemeToggle}>
                            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                        </Button>
                        <Button variant="ghost" onClick={onLogout} className="flex items-center gap-2">
                            <LogOut className="h-4 w-4" />
                            Logout
                        </Button>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Profile Sidebar */}
                    <div className="lg:col-span-1">
                        <Card className="mb-6">
                            <CardHeader className="text-center">
                                <Avatar className="h-24 w-24 mx-auto mb-4">
                                    <AvatarImage src={studentData.avatar} />
                                    <AvatarFallback className="text-lg bg-gradient-to-br from-blue-500 to-green-500 text-white">
                                        MAE
                                    </AvatarFallback>
                                </Avatar>
                                <CardTitle className="text-lg">{studentData.name}</CardTitle>
                                <p className="text-sm text-muted-foreground">{studentData.id}</p>
                                <Badge className="mt-2 bg-gradient-to-r from-green-600 to-blue-600">
                                    {studentData.year}
                                </Badge>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground">Department</label>
                                    <p className="text-sm">{studentData.department}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground">Current CGPA</label>
                                    <p className="text-lg font-bold text-green-600">{studentData.cgpa}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground">Credits Completed</label>
                                    <p className="text-sm">{studentData.credits}/160</p>
                                    <Progress value={(studentData.credits / 160) * 100} className="mt-1" />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Quick Actions */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Quick Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <Button variant="outline" className="w-full justify-start">
                                    <Download className="h-4 w-4 mr-2" />
                                    Download Admit Card
                                </Button>
                                <RequestCertificateForm studentId={studentDbId || 'demo-student'} />
                                <Button variant="outline" className="w-full justify-start">
                                    <Calendar className="h-4 w-4 mr-2" />
                                    View Schedule
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        <Tabs defaultValue="overview" className="w-full flex flex-col">
                            <TabsList className="grid w-full grid-cols-6 mb-6">
                                <TabsTrigger value="overview">Overview</TabsTrigger>
                                <TabsTrigger value="results">Results</TabsTrigger>
                                <TabsTrigger value="fees">Fees</TabsTrigger>
                                <TabsTrigger value="notices">Notices</TabsTrigger>
                                <TabsTrigger value="courses">Courses</TabsTrigger>
                                <TabsTrigger value="profile">Profile</TabsTrigger>
                            </TabsList>

                            {/* Overview Tab */}
                            <TabsContent value="overview" className="space-y-6">
                                {/* Stats Cards */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
                                        <CardContent className="p-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Current CGPA</p>
                                                    <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{studentData.cgpa}</p>
                                                </div>
                                                <TrendingUp className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800">
                                        <CardContent className="p-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-medium text-green-600 dark:text-green-400">Attendance</p>
                                                    <p className="text-2xl font-bold text-green-700 dark:text-green-300">95%</p>
                                                </div>
                                                <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200 dark:border-purple-800">
                                        <CardContent className="p-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-medium text-purple-600 dark:text-purple-400">Pending Fees</p>
                                                    <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">৳13,000</p>
                                                </div>
                                                <AlertCircle className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* Recent Activity & Achievements */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <Award className="h-5 w-5 text-yellow-500" />
                                                Recent Achievements
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            {achievements.map((achievement, index) => (
                                                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800">
                                                    <div className="p-2 rounded-full bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400">
                                                        {achievement.icon}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-medium text-yellow-800 dark:text-yellow-200">{achievement.title}</h4>
                                                        <p className="text-sm text-yellow-600 dark:text-yellow-400">{achievement.description}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <Bell className="h-5 w-5 text-blue-500" />
                                                Recent Notices
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-3">
                                            {notices.slice(0, 3).map((notice, index) => (
                                                <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent cursor-pointer">
                                                    <div className={`w-2 h-2 rounded-full mt-2 ${notice.urgent ? 'bg-red-500' : 'bg-blue-500'}`} />
                                                    <div className="flex-1">
                                                        <h4 className="font-medium">{notice.title}</h4>
                                                        <p className="text-sm text-muted-foreground">{notice.date}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </CardContent>
                                    </Card>
                                </div>
                            </TabsContent>

                            {/* Results Tab */}
                            <TabsContent value="results" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Academic Results - {studentData.semester}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            {results.map((result, index) => (
                                                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                                                    <div className="flex-1">
                                                        <h4 className="font-medium">{result.course}</h4>
                                                        <p className="text-sm text-muted-foreground">{result.credits} Credits</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <Badge className={`${result.grade === 'A' || result.grade === 'A-' ? 'bg-green-500' : result.grade === 'B+' ? 'bg-blue-500' : 'bg-yellow-500'}`}>
                                                            {result.grade}
                                                        </Badge>
                                                        <p className="text-sm text-muted-foreground mt-1">GPA: {result.gpa}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Fees Tab */}
                            <TabsContent value="fees" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <CreditCard className="h-5 w-5" />
                                            Fee Management
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            {fees.map((fee, index) => (
                                                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                                                    <div className="flex-1">
                                                        <h4 className="font-medium">{fee.type}</h4>
                                                        <p className="text-sm text-muted-foreground">Due: {fee.dueDate}</p>
                                                    </div>
                                                    <div className="text-right flex items-center gap-4">
                                                        <p className="font-medium">৳{fee.amount.toLocaleString()}</p>
                                                        <Badge className={fee.status === 'paid' ? 'bg-green-500' : 'bg-red-500'}>
                                                            {fee.status === 'paid' ? 'Paid' : 'Pending'}
                                                        </Badge>
                                                        {fee.status === 'pending' && (
                                                            <PayFeeForm
                                                                studentId={studentDbId || 'demo-student'}
                                                                defaultSemester={studentData.semester}
                                                            />
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Notices Tab */}
                            <TabsContent value="notices" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Latest Notices & Announcements</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            {notices.map((notice, index) => (
                                                <div key={index} className={`p-4 border rounded-lg ${notice.urgent ? 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950' : ''}`}>
                                                    <div className="flex items-start justify-between">
                                                        <div className="flex-1">
                                                            <h4 className="font-medium flex items-center gap-2">
                                                                {notice.title}
                                                                {notice.urgent && <Badge variant="destructive" className="text-xs">Urgent</Badge>}
                                                            </h4>
                                                            <p className="text-sm text-muted-foreground mt-1">{notice.date}</p>
                                                        </div>
                                                        <Button variant="outline" size="sm">
                                                            View Details
                                                        </Button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Courses Tab */}
                            <TabsContent value="courses" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <BookOpen className="h-5 w-5" />
                                            Current Courses
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {results.map((course, index) => (
                                                <Card key={index} className="border-2 hover:shadow-md transition-shadow">
                                                    <CardHeader className="pb-3">
                                                        <CardTitle className="text-lg">{course.course}</CardTitle>
                                                        <Badge variant="outline">{course.credits} Credits</Badge>
                                                    </CardHeader>
                                                    <CardContent>
                                                        <div className="space-y-2">
                                                            <div className="flex justify-between">
                                                                <span className="text-sm text-muted-foreground">Attendance</span>
                                                                <span className="text-sm font-medium">95%</span>
                                                            </div>
                                                            <div className="flex justify-between">
                                                                <span className="text-sm text-muted-foreground">Current Grade</span>
                                                                <Badge className="bg-green-500">{course.grade}</Badge>
                                                            </div>
                                                            <Button variant="outline" size="sm" className="w-full mt-2">
                                                                View Course Details
                                                            </Button>
                                                        </div>
                                                    </CardContent>
                                                </Card>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Profile Tab */}
                            <TabsContent value="profile" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <User className="h-5 w-5" />
                                            Profile Information
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-4">
                                                <div>
                                                    <label className="font-medium text-muted-foreground">Full Name</label>
                                                    <p className="text-lg">{studentData.name}</p>
                                                </div>
                                                <div>
                                                    <label className="font-medium text-muted-foreground">Student ID</label>
                                                    <p className="text-lg">{studentData.id}</p>
                                                </div>
                                                <div>
                                                    <label className="font-medium text-muted-foreground">Department</label>
                                                    <p className="text-lg">{studentData.department}</p>
                                                </div>
                                            </div>
                                            <div className="space-y-4">
                                                <div>
                                                    <label className="font-medium text-muted-foreground">Current Semester</label>
                                                    <p className="text-lg">{studentData.semester}</p>
                                                </div>
                                                <div>
                                                    <label className="font-medium text-muted-foreground">Academic Year</label>
                                                    <p className="text-lg">{studentData.year}</p>
                                                </div>
                                                <div>
                                                    <label className="font-medium text-muted-foreground">CGPA</label>
                                                    <p className="text-lg font-bold text-green-600">{studentData.cgpa}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pt-4 border-t">
                                            <UpdateProfileForm
                                                studentId={studentDbId || 'demo-student'}
                                                defaultValues={{
                                                    fullName: studentData.name,
                                                    phone: '',
                                                    address: '',
                                                }}
                                            />
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            </div>
        </div>
    );
}