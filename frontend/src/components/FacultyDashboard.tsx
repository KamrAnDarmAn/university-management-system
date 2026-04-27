import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
    LogOut, Moon, Sun, Users, BookOpen, Calendar,
    Bell, FileText, BarChart, Clock, UserCheck, PlusCircle
} from 'lucide-react';
import universityLogo from '../assets/8994e0da-2179-44e6-b14e-8fbaac0ed7a5.png';

interface FacultyDashboardProps {
    onLogout: () => void;
    isDarkMode: boolean;
    onThemeToggle: () => void;
}

export function FacultyDashboard({ onLogout, isDarkMode, onThemeToggle }: FacultyDashboardProps) {
    const [activeNotifications, setActiveNotifications] = useState(2);

    // Mock faculty data
    const facultyData = {
        name: "Dr. Sarah Ahmed",
        id: "FC2024001",
        department: "Computer Science & Engineering",
        designation: "Associate Professor",
        experience: "8 years",
        avatar: "",
        courses: 4,
        students: 120
    };

    const courses = [
        { code: "CSE401", name: "Software Engineering", students: 45, schedule: "MW 10:00-11:30" },
        { code: "CSE301", name: "Database Systems", students: 38, schedule: "TTh 2:00-3:30" },
        { code: "CSE205", name: "Data Structures", students: 42, schedule: "MWF 9:00-10:00" },
        { code: "CSE499", name: "Thesis Supervision", students: 8, schedule: "By Appointment" },
    ];

    const recentActivities = [
        { type: "Grade", description: "Graded CSE401 assignments", time: "2 hours ago" },
        { type: "Notice", description: "Posted exam schedule for CSE301", time: "4 hours ago" },
        { type: "Meeting", description: "Faculty meeting attendance", time: "1 day ago" },
        { type: "Research", description: "Submitted research paper", time: "2 days ago" },
    ];

    const upcomingTasks = [
        { task: "Submit final grades for CSE401", deadline: "Mar 15, 2024", priority: "high" },
        { task: "Faculty meeting", deadline: "Mar 10, 2024", priority: "medium" },
        { task: "Research paper review", deadline: "Mar 20, 2024", priority: "low" },
        { task: "Thesis defense evaluation", deadline: "Mar 12, 2024", priority: "high" },
    ];

    const studentPerformance = [
        { course: "CSE401", avgGrade: "B+", passRate: "92%", attendance: "88%" },
        { course: "CSE301", avgGrade: "A-", passRate: "95%", attendance: "91%" },
        { course: "CSE205", avgGrade: "B", passRate: "87%", attendance: "85%" },
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-background/80 backdrop-blur-md border-b sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <img src={universityLogo} alt="University" className="h-10 w-auto" />
                        <div>
                            <h1 className="font-bold">Faculty Portal</h1>
                            <p className="text-sm text-muted-foreground">Welcome back, {facultyData.name}</p>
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
                                    <AvatarImage src={facultyData.avatar} />
                                    <AvatarFallback className="text-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                                        {facultyData.name.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                </Avatar>
                                <CardTitle className="text-lg">{facultyData.name}</CardTitle>
                                <p className="text-sm text-muted-foreground">{facultyData.id}</p>
                                <Badge className="mt-2 bg-gradient-to-r from-purple-600 to-pink-600">
                                    {facultyData.designation}
                                </Badge>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground">Department</label>
                                    <p className="text-sm">{facultyData.department}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground">Experience</label>
                                    <p className="text-sm">{facultyData.experience}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4 pt-2">
                                    <div className="text-center">
                                        <p className="text-lg font-bold text-purple-600">{facultyData.courses}</p>
                                        <p className="text-xs text-muted-foreground">Courses</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-lg font-bold text-pink-600">{facultyData.students}</p>
                                        <p className="text-xs text-muted-foreground">Students</p>
                                    </div>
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
                                    <PlusCircle className="h-4 w-4 mr-2" />
                                    Create Assignment
                                </Button>
                                <Button variant="outline" className="w-full justify-start">
                                    <UserCheck className="h-4 w-4 mr-2" />
                                    Mark Attendance
                                </Button>
                                <Button variant="outline" className="w-full justify-start">
                                    <FileText className="h-4 w-4 mr-2" />
                                    Post Notice
                                </Button>
                                <Button variant="outline" className="w-full justify-start">
                                    <BarChart className="h-4 w-4 mr-2" />
                                    View Analytics
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        <Tabs defaultValue="overview" className="w-full flex flex-col">
                            <TabsList className="grid w-full grid-cols-5 mb-6">
                                <TabsTrigger value="overview">Overview</TabsTrigger>
                                <TabsTrigger value="courses">Courses</TabsTrigger>
                                <TabsTrigger value="students">Students</TabsTrigger>
                                <TabsTrigger value="schedule">Schedule</TabsTrigger>
                                <TabsTrigger value="research">Research</TabsTrigger>
                            </TabsList>

                            {/* Overview Tab */}
                            <TabsContent value="overview" className="space-y-6">
                                {/* Stats Cards */}
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200 dark:border-purple-800">
                                        <CardContent className="p-6 text-center">
                                            <BookOpen className="h-8 w-8 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
                                            <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">{facultyData.courses}</p>
                                            <p className="text-sm text-purple-600 dark:text-purple-400">Active Courses</p>
                                        </CardContent>
                                    </Card>

                                    <Card className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-950 dark:to-pink-900 border-pink-200 dark:border-pink-800">
                                        <CardContent className="p-6 text-center">
                                            <Users className="h-8 w-8 text-pink-600 dark:text-pink-400 mx-auto mb-2" />
                                            <p className="text-2xl font-bold text-pink-700 dark:text-pink-300">{facultyData.students}</p>
                                            <p className="text-sm text-pink-600 dark:text-pink-400">Total Students</p>
                                        </CardContent>
                                    </Card>

                                    <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
                                        <CardContent className="p-6 text-center">
                                            <FileText className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                                            <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">23</p>
                                            <p className="text-sm text-blue-600 dark:text-blue-400">Assignments</p>
                                        </CardContent>
                                    </Card>

                                    <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800">
                                        <CardContent className="p-6 text-center">
                                            <BarChart className="h-8 w-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
                                            <p className="text-2xl font-bold text-green-700 dark:text-green-300">4.2</p>
                                            <p className="text-sm text-green-600 dark:text-green-400">Avg Rating</p>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* Recent Activity & Upcoming Tasks */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <Clock className="h-5 w-5 text-blue-500" />
                                                Recent Activities
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-3">
                                            {recentActivities.map((activity, index) => (
                                                <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent">
                                                    <div className={`w-2 h-2 rounded-full mt-2 ${activity.type === 'Grade' ? 'bg-green-500' :
                                                        activity.type === 'Notice' ? 'bg-blue-500' :
                                                            activity.type === 'Meeting' ? 'bg-purple-500' : 'bg-orange-500'
                                                        }`} />
                                                    <div className="flex-1">
                                                        <h4 className="font-medium">{activity.description}</h4>
                                                        <p className="text-sm text-muted-foreground">{activity.time}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <Calendar className="h-5 w-5 text-orange-500" />
                                                Upcoming Tasks
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-3">
                                            {upcomingTasks.map((task, index) => (
                                                <div key={index} className="flex items-start gap-3 p-3 rounded-lg border">
                                                    <div className="flex-1">
                                                        <h4 className="font-medium">{task.task}</h4>
                                                        <p className="text-sm text-muted-foreground">{task.deadline}</p>
                                                    </div>
                                                    <Badge className={
                                                        task.priority === 'high' ? 'bg-red-500' :
                                                            task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                                                    }>
                                                        {task.priority}
                                                    </Badge>
                                                </div>
                                            ))}
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* Student Performance Overview */}
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Course Performance Overview</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            {studentPerformance.map((perf, index) => (
                                                <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 border rounded-lg">
                                                    <div>
                                                        <h4 className="font-medium">{perf.course}</h4>
                                                    </div>
                                                    <div className="text-center">
                                                        <p className="text-sm text-muted-foreground">Avg Grade</p>
                                                        <Badge className="bg-blue-500">{perf.avgGrade}</Badge>
                                                    </div>
                                                    <div className="text-center">
                                                        <p className="text-sm text-muted-foreground">Pass Rate</p>
                                                        <p className="font-medium text-green-600">{perf.passRate}</p>
                                                    </div>
                                                    <div className="text-center">
                                                        <p className="text-sm text-muted-foreground">Attendance</p>
                                                        <p className="font-medium text-purple-600">{perf.attendance}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Courses Tab */}
                            <TabsContent value="courses" className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-bold">My Courses</h2>
                                    <Button className="bg-gradient-to-r from-purple-600 to-pink-600">
                                        <PlusCircle className="h-4 w-4 mr-2" />
                                        Add New Course
                                    </Button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {courses.map((course, index) => (
                                        <Card key={index} className="border-2 hover:shadow-lg transition-all duration-300">
                                            <CardHeader>
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <CardTitle className="text-lg">{course.code}</CardTitle>
                                                        <p className="text-muted-foreground">{course.name}</p>
                                                    </div>
                                                    <Badge variant="outline">{course.students} Students</Badge>
                                                </div>
                                            </CardHeader>
                                            <CardContent className="space-y-4">
                                                <div>
                                                    <p className="text-sm text-muted-foreground">Schedule</p>
                                                    <p className="font-medium">{course.schedule}</p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Button variant="outline" size="sm" className="flex-1">
                                                        View Details
                                                    </Button>
                                                    <Button variant="outline" size="sm" className="flex-1">
                                                        Grade Book
                                                    </Button>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            </TabsContent>

                            {/* Students Tab */}
                            <TabsContent value="students" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Student Management</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            <div className="flex gap-4">
                                                <Button variant="outline">View All Students</Button>
                                                <Button variant="outline">Mark Attendance</Button>
                                                <Button variant="outline">Send Notifications</Button>
                                            </div>
                                            <div className="border rounded-lg p-4">
                                                <p className="text-center text-muted-foreground">
                                                    Select a course to view and manage students
                                                </p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Schedule Tab */}
                            <TabsContent value="schedule" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Calendar className="h-5 w-5" />
                                            My Schedule
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            {courses.map((course, index) => (
                                                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                                                    <div>
                                                        <h4 className="font-medium">{course.code} - {course.name}</h4>
                                                        <p className="text-sm text-muted-foreground">{course.schedule}</p>
                                                    </div>
                                                    <Badge variant="outline">{course.students} Students</Badge>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Research Tab */}
                            <TabsContent value="research" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Research & Publications</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <Card className="text-center p-6">
                                                <h3 className="text-2xl font-bold text-blue-600">12</h3>
                                                <p className="text-muted-foreground">Publications</p>
                                            </Card>
                                            <Card className="text-center p-6">
                                                <h3 className="text-2xl font-bold text-green-600">3</h3>
                                                <p className="text-muted-foreground">Ongoing Projects</p>
                                            </Card>
                                            <Card className="text-center p-6">
                                                <h3 className="text-2xl font-bold text-purple-600">5</h3>
                                                <p className="text-muted-foreground">Collaborations</p>
                                            </Card>
                                        </div>
                                        <div className="pt-4">
                                            <Button className="w-full md:w-auto bg-gradient-to-r from-purple-600 to-pink-600">
                                                Add New Research Project
                                            </Button>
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