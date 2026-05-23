import { use, useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import {
    LogOut, Moon, Sun, Users, GraduationCap, DollarSign,
    Bell, BarChart, TrendingUp, CheckCircle,
    School, FileText, Settings, Database, Shield
} from 'lucide-react';
import universityLogo from '../assets/8994e0da-2179-44e6-b14e-8fbaac0ed7a5.png';
import { useSession } from '../store/useSession';
import { useNavigate } from 'react-router-dom';


interface UniversityStats {
    totalStudents: number;
    totalFaculty: number;
    totalDepartments: number;
    totalRevenue: number;
    pendingFees: number;
    collectedFees: number
    collectedRate: number
}

interface DepartmentStats {
    departments: {
        name: string;
        students: number;
        faculty: number;
        revenue: number;
        studentJoindThisYear?: number;
        graduatesThisYear?: number;
    }[];

    graduatesThisYear: number;
    studentsJoinedThisYear: number
}


export function AdminDashboard() {
    const [activeNotifications, setActiveNotifications] = useState(5);
    const [universityStats, setUniversityStats] = useState<UniversityStats | null>(null)
    const [departmentStats, setDepartmentStats] = useState<DepartmentStats | null>(null)
    const navigate = useNavigate()
    const session = useSession();
    const profile = session.user;

    const departments = departmentStats ? departmentStats.departments : null
    useEffect(() => {
        if (!session.user && profile?.user.role !== 'ADMIN')
            navigate('/')
    }, [])

    useEffect(() => {
        (async () => {
            const universityStatsRes = await fetch('http://localhost:4000/admin/university-stats')
            const universityStatsResult = await universityStatsRes.json()
            if (universityStatsResult.success) {
                setUniversityStats(universityStatsResult.data)
            }

            const departmentStatsRes = await fetch('http://localhost:4000/admin/department-stats')
            const departmentStatsResult = await departmentStatsRes.json()
            if (departmentStatsResult.success) {
                setDepartmentStats(departmentStatsResult.data)
            }


        })()
    }, [])

    console.log('DEPARTMENT DATA: ', departmentStats)



    // Mock admin data
    // const universityStats = {
    //     totalStudents: 15243,
    //     totalFaculty: 842,
    //     totalDepartments: 52,
    //     totalRevenue: 45500000,
    //     pendingFees: 2350000,
    //     collectedFees: 43150000
    // };

    // Mock admin data
    // const universityStats = {
    //     totalStudents: 15243,
    //     totalFaculty: 842,
    //     totalDepartments: 52,
    //     totalRevenue: 45500000,
    //     pendingFees: 2350000,
    //     collectedFees: 43150000
    // };

    // const departmentStats = [
    //     { name: "Computer Science & Engineering", students: 2180, faculty: 45, revenue: 8500000 },
    //     { name: "Business Administration", students: 1950, faculty: 38, revenue: 7200000 },
    //     { name: "Electrical & Electronic Engineering", students: 1420, faculty: 32, revenue: 5800000 },
    //     { name: "Law", students: 980, faculty: 28, revenue: 4200000 },
    //     { name: "Pharmacy", students: 850, faculty: 25, revenue: 3800000 },
    // ];

    const recentActivities = [
        { type: "student", description: "New student registration: 145 applications", time: "2 hours ago", status: "success" },
        { type: "payment", description: "Fee collection: ৳2,850,000 received", time: "4 hours ago", status: "success" },
        { type: "faculty", description: "Faculty performance review completed", time: "6 hours ago", status: "info" },
        { type: "system", description: "System backup completed successfully", time: "8 hours ago", status: "success" },
        { type: "alert", description: "Server maintenance scheduled", time: "1 day ago", status: "warning" },
    ];

    const paymentAnalytics = {
        totalCollected: 43150000,
        totalPending: 2350000,
        thisMonth: 8500000,
        lastMonth: 7200000,
        collectionRate: 94.8
    };

    const systemHealth = {
        serverUptime: 99.8,
        databaseHealth: 98.5,
        backupStatus: "Current",
        lastBackup: "2 hours ago"
    };


    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-background/80 backdrop-blur-md border-b sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <img src={universityLogo} alt="University" className="h-10 w-auto" />
                        <div>
                            <h1 className="font-bold">Admin Portal</h1>
                            <p className="text-sm text-muted-foreground">Welcome back, Mr. {profile?.fullName}</p>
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
                        {/* <Button variant="ghost" size="icon" onClick={onThemeToggle}>
                            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                        </Button> */}
                        <Button variant="ghost" onClick={session.logout} className="flex items-center gap-2">
                            <LogOut className="h-4 w-4" />
                            Logout
                        </Button>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Admin Profile Sidebar */}
                    <div className="lg:col-span-1">
                        <Card className="mb-6">
                            <CardHeader className="text-center">
                                <Avatar className="h-24 w-24 mx-auto mb-4">
                                    <AvatarFallback className="text-lg bg-linear-to-br from-red-500 to-orange-500 text-white">
                                        {profile?.fullName.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                </Avatar>
                                <CardTitle className="text-lg">{profile?.fullName}</CardTitle>
                                <p className="text-sm text-muted-foreground">{profile?.adminId}</p>
                                <Badge className="mt-2 bg-linear-to-r from-red-600 to-orange-600">
                                    {profile?.roleTitle}
                                </Badge>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground">Department</label>
                                    <p className="text-sm">{profile?.department}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground">Access Level</label>
                                    <p className="text-sm">{profile?.accessLevel}</p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Quick Admin Actions */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Quick Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <Button variant="outline" className="w-full justify-start">
                                    <Users className="h-4 w-4 mr-2" />
                                    Manage Users
                                </Button>
                                <Button variant="outline" className="w-full justify-start">
                                    <FileText className="h-4 w-4 mr-2" />
                                    Generate Reports
                                </Button>
                                <Button variant="outline" className="w-full justify-start">
                                    <Settings className="h-4 w-4 mr-2" />
                                    System Settings
                                </Button>
                                <Button variant="outline" className="w-full justify-start">
                                    <Shield className="h-4 w-4 mr-2" />
                                    Security Audit
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        <Tabs defaultValue="overview" className="w-full flex flex-col">
                            <TabsList className="grid w-full grid-cols-6 mb-6">
                                <TabsTrigger value="overview">Overview</TabsTrigger>
                                <TabsTrigger value="students">Students</TabsTrigger>
                                <TabsTrigger value="faculty">Faculty</TabsTrigger>
                                <TabsTrigger value="finances">Finances</TabsTrigger>
                                <TabsTrigger value="departments">Departments</TabsTrigger>
                                <TabsTrigger value="system">System</TabsTrigger>
                            </TabsList>

                            {/* Overview Tab */}
                            <TabsContent value="overview" className="space-y-6">
                                {/* Key Metrics */}
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    <Card className="bg-linear-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
                                        <CardContent className="p-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Total Students</p>
                                                    <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{universityStats ? universityStats?.totalStudents.toLocaleString() : '_'}</p>
                                                </div>
                                                <GraduationCap className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card className="bg-linear-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800">
                                        <CardContent className="p-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-medium text-green-600 dark:text-green-400">Total Faculty</p>
                                                    <p className="text-2xl font-bold text-green-700 dark:text-green-300">{universityStats ? universityStats?.totalFaculty : '_'}</p>
                                                </div>
                                                <Users className="h-8 w-8 text-green-600 dark:text-green-400" />
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card className="bg-linear-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200 dark:border-purple-800">
                                        <CardContent className="p-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-medium text-purple-600 dark:text-purple-400">Departments</p>
                                                    <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">{universityStats?.totalDepartments}</p>
                                                </div>
                                                <School className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card className="bg-linear-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 border-orange-200 dark:border-orange-800">
                                        <CardContent className="p-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-medium text-orange-600 dark:text-orange-400">Total Revenue</p>
                                                    <p className="text-2xl font-bold text-orange-700 dark:text-orange-300">৳{(universityStats ? universityStats?.totalRevenue / 1000000 : 0.0).toFixed(2)}M</p>
                                                </div>
                                                <DollarSign className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* Revenue & Collection Analytics */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <TrendingUp className="h-5 w-5 text-green-500" />
                                                Fee Collection Overview
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="space-y-2">
                                                <div className="flex justify-between">
                                                    <span className="text-sm text-muted-foreground">Collection Rate</span>
                                                    <span className="font-medium">{universityStats?.collectedRate}%</span>
                                                </div>
                                                <Progress value={universityStats?.collectedRate} className="h-2" />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-sm text-muted-foreground">Collected</p>
                                                    <p className="font-bold text-green-600">৳{(universityStats?.collectedFees / 1000000).toFixed(1)}M</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-muted-foreground">Pending</p>
                                                    <p className="font-bold text-red-600">৳{(universityStats?.pendingFees / 1000000).toFixed(1)}M</p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <BarChart className="h-5 w-5 text-blue-500" />
                                                System Health
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="space-y-3">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-sm">Server Uptime</span>
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-medium">{systemHealth.serverUptime}%</span>
                                                        <CheckCircle className="h-4 w-4 text-green-500" />
                                                    </div>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-sm">Database Health</span>
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-medium">{systemHealth.databaseHealth}%</span>
                                                        <CheckCircle className="h-4 w-4 text-green-500" />
                                                    </div>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-sm">Last Backup</span>
                                                    <Badge variant="outline" className="bg-green-50 text-green-700 dark:bg-green-900 dark:text-green-300">
                                                        {systemHealth.lastBackup}
                                                    </Badge>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* Recent Activities */}
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Recent System Activities</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-3">
                                            {recentActivities.map((activity, index) => (
                                                <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent">
                                                    <div className={`w-2 h-2 rounded-full mt-2 ${activity.status === 'success' ? 'bg-green-500' :
                                                        activity.status === 'warning' ? 'bg-yellow-500' :
                                                            activity.status === 'info' ? 'bg-blue-500' : 'bg-red-500'
                                                        }`} />
                                                    <div className="flex-1">
                                                        <h4 className="font-medium">{activity.description}</h4>
                                                        <p className="text-sm text-muted-foreground">{activity.time}</p>
                                                    </div>
                                                    <Badge className={
                                                        activity.status === 'success' ? 'bg-green-500' :
                                                            activity.status === 'warning' ? 'bg-yellow-500' :
                                                                activity.status === 'info' ? 'bg-blue-500' : 'bg-red-500'
                                                    }>
                                                        {activity.status}
                                                    </Badge>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Students Tab */}
                            <TabsContent value="students" className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-bold">Student Management</h2>
                                    <div className="flex gap-2">
                                        <Button variant="outline">Export Data</Button>
                                        <Button className="bg-linear-to-r from-blue-600 to-green-600">Add Student</Button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <Card>
                                        <CardContent className="p-6 text-center">
                                            <h3 className="text-2xl font-bold text-blue-600">{universityStats && universityStats.totalStudents}</h3>
                                            <p className="text-muted-foreground">Total Students</p>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardContent className="p-6 text-center">
                                            <h3 className="text-2xl font-bold text-green-600">{departmentStats ? departmentStats.studentJoindThisYear : '0'}</h3>
                                            <p className="text-muted-foreground">New This Semester</p>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardContent className="p-6 text-center">
                                            <h3 className="text-2xl font-bold text-purple-600">{departmentStats ? departmentStats.graduatesThisYear : '0'}</h3>
                                            <p className="text-muted-foreground">Graduates This Year</p>
                                        </CardContent>
                                    </Card>
                                </div>

                                <Card>
                                    <CardHeader>
                                        <CardTitle>Student Distribution by Department</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            {departments && departments.map((dept, index) => (
                                                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                                                    <div className="flex-1">
                                                        <h4 className="font-medium">{dept.name}</h4>
                                                        <p className="text-sm text-muted-foreground">{dept.students} students • {dept.faculty} faculty</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="font-medium">৳{(dept.revenue / 1000000).toFixed(2)}M</p>
                                                        <p className="text-sm text-muted-foreground">Revenue</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Faculty Tab */}
                            <TabsContent value="faculty" className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-bold">Faculty Management</h2>
                                    <div className="flex gap-2">
                                        <Button variant="outline">Performance Review</Button>
                                        <Button className="bg-linear-to-r from-purple-600 to-pink-600">Add Faculty</Button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    <Card>
                                        <CardContent className="p-6 text-center">
                                            <h3 className="text-2xl font-bold text-purple-600">842</h3>
                                            <p className="text-muted-foreground">Total Faculty</p>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardContent className="p-6 text-center">
                                            <h3 className="text-2xl font-bold text-blue-600">156</h3>
                                            <p className="text-muted-foreground">Professors</p>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardContent className="p-6 text-center">
                                            <h3 className="text-2xl font-bold text-green-600">324</h3>
                                            <p className="text-muted-foreground">Associate Prof.</p>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardContent className="p-6 text-center">
                                            <h3 className="text-2xl font-bold text-orange-600">362</h3>
                                            <p className="text-muted-foreground">Assistant Prof.</p>
                                        </CardContent>
                                    </Card>
                                </div>
                            </TabsContent>

                            {/* Finances Tab */}
                            <TabsContent value="finances" className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-bold">Financial Management</h2>
                                    <div className="flex gap-2">
                                        <Button variant="outline">Generate Report</Button>
                                        <Button className="bg-linear-to-r from-green-600 to-blue-600">Export Data</Button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Revenue Breakdown</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="space-y-3">
                                                <div className="flex justify-between">
                                                    <span>Tuition Fees</span>
                                                    <span className="font-medium">৳35.2M (77%)</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>Admission Fees</span>
                                                    <span className="font-medium">৳4.8M (11%)</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>Lab & Library Fees</span>
                                                    <span className="font-medium">৳3.2M (7%)</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>Other Fees</span>
                                                    <span className="font-medium">৳2.3M (5%)</span>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Payment Methods</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="space-y-3">
                                                <div className="flex justify-between">
                                                    <span>Bank Transfer</span>
                                                    <span className="font-medium">45%</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>Mobile Banking</span>
                                                    <span className="font-medium">35%</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>Card Payment</span>
                                                    <span className="font-medium">15%</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>Cash</span>
                                                    <span className="font-medium">5%</span>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </TabsContent>

                            {/* Departments Tab */}
                            <TabsContent value="departments" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Department Overview</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            {departments && departments.map((dept, index) => (
                                                <Card key={index} className="p-4">
                                                    <div className="flex justify-between items-center">
                                                        <div>
                                                            <h4 className="font-medium">{dept.name}</h4>
                                                            <p className="text-sm text-muted-foreground">
                                                                {dept.students} students • {dept.faculty} faculty members
                                                            </p>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="font-bold">৳{(dept.revenue / 1000000).toFixed(2)}M</p>
                                                            <p className="text-sm text-muted-foreground">Annual Revenue</p>
                                                        </div>
                                                    </div>
                                                </Card>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* System Tab */}
                            <TabsContent value="system" className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <Database className="h-5 w-5" />
                                                System Status
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="space-y-3">
                                                <div className="flex justify-between items-center">
                                                    <span>Server Status</span>
                                                    <Badge className="bg-green-500">Online</Badge>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span>Database</span>
                                                    <Badge className="bg-green-500">Healthy</Badge>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span>Backup Status</span>
                                                    <Badge className="bg-green-500">Current</Badge>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span>SSL Certificate</span>
                                                    <Badge className="bg-green-500">Valid</Badge>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <Shield className="h-5 w-5" />
                                                Security Overview
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="space-y-3">
                                                <div className="flex justify-between items-center">
                                                    <span>Failed Login Attempts</span>
                                                    <span className="font-medium">12 (Last 24h)</span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span>Active Sessions</span>
                                                    <span className="font-medium">2,845</span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span>Last Security Scan</span>
                                                    <span className="font-medium">2 hours ago</span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span>Threats Blocked</span>
                                                    <span className="font-medium">0 (Today)</span>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            </div>
        </div>
    );
}