import { useEffect, useMemo, useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import {
    Users, GraduationCap, DollarSign,
    BarChart, TrendingUp, CheckCircle,
    School, Database, Shield
} from 'lucide-react';
import { useSession } from '../store/useSession';
import { useNavigate } from 'react-router-dom';
import { AddStudentForm, AddFacultyForm, PerformanceReviewForm } from './forms';
import { useAdminDashboard } from '../hooks/use-admin-dashboard';
import { DashboardError, DashboardLoading } from './DashboardLoading';
import { StudentDetailSheet } from './students/student-detail-sheet';
import { FacultyDetailSheet } from './faculty/faculty-detail-sheet';
import Navbar from './Navbar';

const systemHealth = {
    serverUptime: 99.8,
    databaseHealth: 98.5,
    backupStatus: "Current",
    lastBackup: "2 hours ago"
};

export function AdminDashboard() {
    const navigate = useNavigate();
    const session = useSession();
    const profile = session.user;
    const {
        loading,
        error,
        universityStats,
        departmentStats,
        facultyBreakdown,
        financeBreakdown,
        recentActivities,
        students,
        faculty,
        refresh,
    } = useAdminDashboard();

    const collectedRate = universityStats?.collectedRate ?? 0;
    const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
    const [selectedFacultyId, setSelectedFacultyId] = useState<string | null>(null);

    const departments = departmentStats?.departments ?? [];
    const studentGraduateThisYear = useMemo(() => {
        return students.filter(st => st.academicYear === 'Final Year')
    }, [students])

    useEffect(() => {
        if (!session.user) navigate('/');
    }, [session.user, navigate]);

    if (loading) {
        return (
            <div className="min-h-screen bg-background">
                <DashboardLoading label="Loading admin portal..." />
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-background">
                <DashboardError message={error} onRetry={refresh} />
            </div>
        );
    }


    return (
        <div className="min-h-screen bg-background">

            <Navbar title='Admin Portal' description={`Welcome back, ${profile?.fullName}`} />

            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <div className="lg:col-span-1">
                        <Card className="mb-6">
                            <CardHeader className="text-center">
                                <Avatar className="h-24 w-24 mx-auto mb-4">
                                    <AvatarFallback className="text-lg bg-linear-to-br from-red-500 to-orange-500 text-white">
                                        {profile?.fullName?.split(' ').map(n => n[0]).join('') ?? 'A'}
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

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Quick Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 flex flex-col">
                                <AddStudentForm onSubmitted={refresh} trigger={
                                    <Button variant="outline" className="w-full justify-start">
                                        <Users className="h-4 w-4 mr-2" />
                                        Add Student
                                    </Button>
                                } />
                                <AddFacultyForm onSubmitted={refresh} trigger={
                                    <Button variant="outline" className="w-full justify-start">
                                        <Users className="h-4 w-4 mr-2" />
                                        Add Faculty
                                    </Button>
                                } />
                                <Button variant="outline" className="w-full justify-start" onClick={refresh}>
                                    <BarChart className="h-4 w-4 mr-2" />
                                    Refresh Dashboard
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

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

                            <TabsContent value="overview" className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    <Card className="bg-linear-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
                                        <CardContent className="p-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Total Students</p>
                                                    <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                                                        {universityStats?.totalStudents.toLocaleString() ?? '—'}
                                                    </p>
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
                                                    <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                                                        {universityStats?.totalFaculty ?? '—'}
                                                    </p>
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
                                                    <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">
                                                        {universityStats?.totalDepartments ?? '—'}
                                                    </p>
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
                                                    <p className="text-2xl font-bold text-orange-700 dark:text-orange-300">
                                                        ৳{((universityStats?.totalRevenue ?? 0) / 1_000_000).toFixed(2)}M
                                                    </p>
                                                </div>
                                                <DollarSign className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>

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
                                                    <span className="font-medium">{collectedRate.toFixed(1)}%</span>
                                                </div>
                                                <Progress value={collectedRate} className="h-2" />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-sm text-muted-foreground">Collected</p>
                                                    <p className="font-bold text-green-600">
                                                        ৳{((universityStats?.collectedFees ?? 0) / 1_000_000).toFixed(1)}M
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-muted-foreground">Pending</p>
                                                    <p className="font-bold text-red-600">
                                                        ৳{((universityStats?.pendingFees ?? 0) / 1_000_000).toFixed(1)}M
                                                    </p>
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

                                <Card>
                                    <CardHeader>
                                        <CardTitle>Recent System Activities</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-3">
                                            {recentActivities.length === 0 ? (
                                                <p className="text-sm text-muted-foreground text-center py-4">No recent activities</p>
                                            ) : (
                                                recentActivities.map((activity, index) => (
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
                                                ))
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="students" className="space-y-6">
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                    <h2 className="text-2xl font-bold">Student Management</h2>
                                    <div className="flex gap-2">
                                        <AddStudentForm onSubmitted={refresh} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <Card>
                                        <CardContent className="p-6 text-center">
                                            <h3 className="text-2xl font-bold text-blue-600">{universityStats?.totalStudents ?? 0}</h3>
                                            <p className="text-muted-foreground">Total Students</p>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardContent className="p-6 text-center">
                                            <h3 className="text-2xl font-bold text-green-600">{departmentStats?.studentsJoinedThisYear ?? 0}</h3>
                                            <p className="text-muted-foreground">New This Year</p>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardContent className="p-6 text-center">
                                            <h3 className="text-2xl font-bold text-purple-600">{studentGraduateThisYear.length ?? 0}</h3>
                                            <p className="text-muted-foreground">Final Year Students</p>
                                        </CardContent>
                                    </Card>
                                </div>

                                <Card>
                                    <CardHeader>
                                        <CardTitle>All Students</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-3 max-h-[480px] overflow-y-auto">
                                            {students.map((s) => (
                                                <button
                                                    key={s.id}
                                                    type="button"
                                                    className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 border rounded-lg hover:bg-accent text-left"
                                                    onClick={() => setSelectedStudentId(s.id)}
                                                >
                                                    <div>
                                                        <h4 className="font-medium">{s.fullName}</h4>
                                                        <p className="text-sm text-muted-foreground">
                                                            {s.studentId} · {s.department?.name ?? 'No dept'} · {s.currentSemester}
                                                        </p>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <Badge variant="outline">CGPA {s.cgpa.toFixed(2)}</Badge>
                                                        <Badge className={s.user.isActive ? 'bg-green-500' : 'bg-red-500'}>
                                                            {s.user.isActive ? 'Active' : 'Inactive'}
                                                        </Badge>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="faculty" className="space-y-6">
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                    <h2 className="text-2xl font-bold">Faculty Management</h2>
                                    <div className="flex flex-wrap gap-2">
                                        <PerformanceReviewForm />
                                        <AddFacultyForm onSubmitted={refresh} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <Card>
                                        <CardContent className="p-6 text-center">
                                            <h3 className="text-2xl font-bold text-purple-600">{facultyBreakdown?.total ?? 0}</h3>
                                            <p className="text-muted-foreground">Total Faculty</p>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardContent className="p-6 text-center">
                                            <h3 className="text-2xl font-bold text-blue-600">{facultyBreakdown?.professors ?? 0}</h3>
                                            <p className="text-muted-foreground">Professors</p>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardContent className="p-6 text-center">
                                            <h3 className="text-2xl font-bold text-green-600">{facultyBreakdown?.associate ?? 0}</h3>
                                            <p className="text-muted-foreground">Associate Prof.</p>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardContent className="p-6 text-center">
                                            <h3 className="text-2xl font-bold text-orange-600">{facultyBreakdown?.assistant ?? 0}</h3>
                                            <p className="text-muted-foreground">Assistant Prof.</p>
                                        </CardContent>
                                    </Card>
                                </div>

                                <Card>
                                    <CardHeader>
                                        <CardTitle>All Faculty</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-3 max-h-120 overflow-y-auto">
                                            {faculty.map((f) => (
                                                <button
                                                    key={f.id}
                                                    type="button"
                                                    className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 border rounded-lg hover:bg-accent text-left"
                                                    onClick={() => setSelectedFacultyId(f.id)}
                                                >
                                                    <div>
                                                        <h4 className="font-medium">{f.fullName}</h4>
                                                        <p className="text-sm text-muted-foreground">
                                                            {f.employeeId} · {f.jobTitle} · {f.department?.name ?? 'No dept'}
                                                        </p>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <Badge variant="outline">{f._count.courses} courses</Badge>
                                                        {/* <Badge variant="outline">★ {f.avgRating.toFixed(1)}</Badge> */}
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="finances" className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-bold">Financial Management</h2>
                                    <Button variant="outline" onClick={refresh}>Refresh</Button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Revenue by Fee Type</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            {financeBreakdown?.breakdown.length ? (
                                                financeBreakdown.breakdown.map((item) => (
                                                    <div key={item.type} className="flex justify-between">
                                                        <span>{item.type}</span>
                                                        <span className="font-medium">
                                                            ৳{(item.amount / 1_000_000).toFixed(2)}M ({item.percent}%)
                                                        </span>
                                                    </div>
                                                ))
                                            ) : (
                                                <p className="text-sm text-muted-foreground">No payment data yet</p>
                                            )}
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Summary</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-3">
                                            <div className="flex justify-between">
                                                <span>Total Collected (paid)</span>
                                                <span className="font-medium text-green-600">
                                                    ৳{((universityStats?.collectedFees ?? 0) / 1_000).toLocaleString()}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Pending / Overdue</span>
                                                <span className="font-medium text-red-600">
                                                    ৳{((universityStats?.pendingFees ?? 0) / 1_000).toLocaleString()}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Collection Rate</span>
                                                <span className="font-medium">{collectedRate.toFixed(1)}%</span>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </TabsContent>

                            <TabsContent value="departments" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Department Overview</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            {departments.map((dept, index) => (
                                                <Card key={index} className="p-4">
                                                    <div className="flex flex-col sm:flex-row justify-between gap-2">
                                                        <div>
                                                            <h4 className="font-medium">{dept.name}</h4>
                                                            <p className="text-sm text-muted-foreground">
                                                                {dept.students} students · {dept.faculty} faculty members
                                                            </p>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="font-bold">৳{(dept.revenue / 1_000_000).toFixed(2)}M</p>
                                                            <p className="text-sm text-muted-foreground">Fee Revenue</p>
                                                        </div>
                                                    </div>
                                                </Card>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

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
                                                    <span>Students in DB</span>
                                                    <span className="font-medium">{universityStats?.totalStudents}</span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span>Faculty in DB</span>
                                                    <span className="font-medium">{universityStats?.totalFaculty}</span>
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
                                                    <span>Active Users</span>
                                                    <span className="font-medium">
                                                        {(students.filter(s => s.user.isActive).length) +
                                                            (faculty.filter(f => f.user.isActive).length)}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span>System Logs</span>
                                                    <span className="font-medium">{recentActivities.length} recent</span>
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

            <StudentDetailSheet
                studentId={selectedStudentId}
                open={!!selectedStudentId}
                onOpenChange={(open) => !open && setSelectedStudentId(null)}
                onChanged={refresh}
            />

            <FacultyDetailSheet
                facultyId={selectedFacultyId}
                open={!!selectedFacultyId}
                onOpenChange={(open) => !open && setSelectedFacultyId(null)}
                onChanged={refresh}
            />
        </div>
    );
}
