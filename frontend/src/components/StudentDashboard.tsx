import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
    LogOut, Moon, Sun, User, BookOpen, CreditCard,
    Bell, Award, Calendar, Download, CheckCircle, AlertCircle,
    TrendingUp, Trophy, Star, Target
} from 'lucide-react';
import universityLogo from '../assets/8994e0da-2179-44e6-b14e-8fbaac0ed7a5.png';
import studentAvatar from '../assets/651002f6876413a3b201123bf1660ae20713e019.png';
import { useSession } from '../store/useSession';
import { useNavigate } from 'react-router-dom';
import { useStudentDashboard } from '../hooks/use-student-dashboard';
import { DashboardError, DashboardLoading } from './dashboard-loading';
import { PayFeeForm, RequestCertificateForm, UpdateProfileForm } from './forms';
import { CourseDetailSheet } from './courses/course-detail-sheet';
import { NoticeDetailDialog } from './notices/notice-detail-dialog';
import { ModeToggle } from './mode-toggle';
import Navbar from './Navbar';

export function StudentDashboard() {
    const session = useSession();
    const navigate = useNavigate();
    const studentProfileId = (session.user as { id?: string } | null)?.id;
    const { loading, error, data, refresh } = useStudentDashboard(studentProfileId);
    const [activeNotifications] = useState(3);
    const [selectedCourse, setSelectedCourse] = useState<{
        courseId: string;
        enrollmentId: string;
    } | null>(null);
    const [selectedNotice, setSelectedNotice] = useState<{
        title: string;
        content: string;
        type: string;
        date: string;
        urgent?: boolean;
    } | null>(null);

    if (loading) {
        return (
            <div className="min-h-screen bg-background">
                <DashboardLoading label="Loading student portal..." />
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="min-h-screen bg-background">
                <DashboardError message={error ?? 'No student data'} onRetry={refresh} />
            </div>
        );
    }

    const { profile, stats, results, fees, notices, achievements, enrollments } = data;
    const creditsTarget = 160;

    return (
        <div className="min-h-screen bg-background">

            <Navbar title='Student Portal' description={`Welcome back, ${profile?.fullName}`} />

            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <div className="lg:col-span-1">
                        <Card className="mb-6">
                            <CardHeader className="text-center">
                                <Avatar className="h-24 w-24 mx-auto mb-4">
                                    <AvatarImage src={profile.profilePicture ?? studentAvatar} />
                                    <AvatarFallback className="text-lg bg-gradient-to-br from-blue-500 to-green-500 text-white">
                                        {profile.fullName.split(' ').map(n => n[0]).join('').slice(0, 3)}
                                    </AvatarFallback>
                                </Avatar>
                                <CardTitle className="text-lg">{profile.fullName}</CardTitle>
                                <p className="text-sm text-muted-foreground">{profile.studentId}</p>
                                <Badge className="mt-2 bg-gradient-to-r from-green-600 to-blue-600">
                                    {profile.academicYear}
                                </Badge>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground">Department</label>
                                    <p className="text-sm">{profile.department}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground">Current CGPA</label>
                                    <p className="text-lg font-bold text-green-600">{profile.cgpa.toFixed(2)}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground">Credits Completed</label>
                                    <p className="text-sm">{profile.completedCredits}/{creditsTarget}</p>
                                    <Progress value={(profile.completedCredits / creditsTarget) * 100} className="mt-1" />
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Quick Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 flex flex-col">
                                <Button variant="outline" className="w-full justify-start">
                                    <Download className="h-4 w-4 mr-2" />
                                    Download Admit Card
                                </Button>
                                <RequestCertificateForm studentId={profile.id} />
                                <Button variant="outline" className="w-full justify-start" onClick={refresh}>
                                    <Calendar className="h-4 w-4 mr-2" />
                                    Refresh Data
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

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

                            <TabsContent value="overview" className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
                                        <CardContent className="p-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Current CGPA</p>
                                                    <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{stats.cgpa.toFixed(2)}</p>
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
                                                    <p className="text-2xl font-bold text-green-700 dark:text-green-300">{stats.attendanceRate}%</p>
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
                                                    <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">৳{stats.pendingFees.toLocaleString()}</p>
                                                </div>
                                                <AlertCircle className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <Award className="h-5 w-5 text-yellow-500" />
                                                Recent Achievements
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            {achievements.length === 0 ? (
                                                <p className="text-sm text-muted-foreground text-center py-4">No achievements recorded</p>
                                            ) : (
                                                achievements.map((achievement, index) => (
                                                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800">
                                                        <div className="p-2 rounded-full bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400">
                                                            {index % 3 === 0 ? <Trophy className="h-5 w-5" /> : index % 3 === 1 ? <Target className="h-5 w-5" /> : <Star className="h-5 w-5" />}
                                                        </div>
                                                        <div>
                                                            <h4 className="font-medium text-yellow-800 dark:text-yellow-200">{achievement.title}</h4>
                                                            <p className="text-sm text-yellow-600 dark:text-yellow-400">{achievement.description}</p>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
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
                                            {notices.slice(0, 3).map((notice) => (
                                                <button
                                                    key={notice.id}
                                                    type="button"
                                                    className="w-full flex items-start gap-3 p-3 rounded-lg hover:bg-accent text-left"
                                                    onClick={() => setSelectedNotice(notice)}
                                                >
                                                    <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${notice.urgent ? 'bg-red-500' : 'bg-blue-500'}`} />
                                                    <div className="flex-1">
                                                        <h4 className="font-medium">{notice.title}</h4>
                                                        <p className="text-sm text-muted-foreground">{notice.date}</p>
                                                    </div>
                                                </button>
                                            ))}
                                        </CardContent>
                                    </Card>
                                </div>
                            </TabsContent>

                            <TabsContent value="results" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Academic Results — {profile.semester}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {results.length === 0 ? (
                                            <p className="text-center text-muted-foreground py-6">No results published yet</p>
                                        ) : (
                                            <div className="space-y-4">
                                                {results.map((result, index) => (
                                                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                                                        <div className="flex-1">
                                                            <h4 className="font-medium">{result.course}</h4>
                                                            <p className="text-sm text-muted-foreground">{result.credits} Credits · {result.semester}</p>
                                                        </div>
                                                        <div className="text-right">
                                                            <Badge className={`${result.grade.startsWith('A') ? 'bg-green-500' : result.grade.startsWith('B') ? 'bg-blue-500' : 'bg-yellow-500'}`}>
                                                                {result.grade}
                                                            </Badge>
                                                            <p className="text-sm text-muted-foreground mt-1">GPA: {result.gpa.toFixed(1)}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="fees" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <CreditCard className="h-5 w-5" />
                                            Fee Management
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {fees.length === 0 ? (
                                            <p className="text-center text-muted-foreground py-6">No fee records</p>
                                        ) : (
                                            <div className="space-y-4">
                                                {fees.map((fee) => (
                                                    <div key={fee.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 border rounded-lg">
                                                        <div className="flex-1">
                                                            <h4 className="font-medium">{fee.type}</h4>
                                                            <p className="text-sm text-muted-foreground">{fee.semester} · {fee.dueDate}</p>
                                                        </div>
                                                        <div className="flex items-center gap-3 flex-wrap">
                                                            <p className="font-medium">৳{fee.amount.toLocaleString()}</p>
                                                            <Badge className={fee.status === 'paid' ? 'bg-green-500' : 'bg-red-500'}>
                                                                {fee.status === 'paid' ? 'Paid' : 'Pending'}
                                                            </Badge>
                                                            {fee.status !== 'paid' && (
                                                                <PayFeeForm
                                                                    studentId={profile.id}
                                                                    defaultSemester={profile.semester}
                                                                />
                                                            )}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="notices" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Latest Notices & Announcements</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            {notices.map((notice) => (
                                                <button
                                                    key={notice.id}
                                                    type="button"
                                                    className={`w-full text-left p-4 border rounded-lg hover:bg-accent ${notice.urgent ? 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950' : ''}`}
                                                    onClick={() => setSelectedNotice(notice)}
                                                >
                                                    <h4 className="font-medium flex items-center gap-2 flex-wrap">
                                                        {notice.title}
                                                        {notice.urgent && <Badge variant="destructive" className="text-xs">Urgent</Badge>}
                                                        <Badge variant="outline" className="text-xs">{notice.type}</Badge>
                                                    </h4>
                                                    <p className="text-sm text-muted-foreground mt-1">{notice.date}</p>
                                                    <p className="text-sm mt-2 line-clamp-2">{notice.content}</p>
                                                </button>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="courses" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <BookOpen className="h-5 w-5" />
                                            Current Courses
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {enrollments.length === 0 ? (
                                            <p className="text-center text-muted-foreground py-6">No active enrollments</p>
                                        ) : (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {enrollments.map((course, index) => {
                                                    const result = results.find(r => r.courseCode === course.code);
                                                    return (
                                                        <Card
                                                            key={index}
                                                            className="border-2 hover:shadow-md transition-shadow cursor-pointer"
                                                            onClick={() => setSelectedCourse({
                                                                courseId: course.courseId,
                                                                enrollmentId: course.enrollmentId,
                                                            })}
                                                        >
                                                            <CardHeader className="pb-3">
                                                                <CardTitle className="text-lg">{course.code}: {course.name}</CardTitle>
                                                                <Badge variant="outline">{course.credits} Credits</Badge>
                                                            </CardHeader>
                                                            <CardContent className="space-y-2">
                                                                <p className="text-sm text-muted-foreground">Instructor: {course.instructor}</p>
                                                                <p className="text-sm text-muted-foreground">Schedule: {course.schedule}</p>
                                                                {result && (
                                                                    <div className="flex justify-between pt-2">
                                                                        <span className="text-sm text-muted-foreground">Grade</span>
                                                                        <Badge className="bg-green-500">{result.grade}</Badge>
                                                                    </div>
                                                                )}
                                                            </CardContent>
                                                        </Card>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </TabsContent>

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
                                                    <p className="text-lg">{profile.fullName}</p>
                                                </div>
                                                <div>
                                                    <label className="font-medium text-muted-foreground">Student ID</label>
                                                    <p className="text-lg">{profile.studentId}</p>
                                                </div>
                                                <div>
                                                    <label className="font-medium text-muted-foreground">Email</label>
                                                    <p className="text-lg">{profile.email}</p>
                                                </div>
                                                <div>
                                                    <label className="font-medium text-muted-foreground">Department</label>
                                                    <p className="text-lg">{profile.department}</p>
                                                </div>
                                            </div>
                                            <div className="space-y-4">
                                                <div>
                                                    <label className="font-medium text-muted-foreground">Current Semester</label>
                                                    <p className="text-lg">{profile.semester}</p>
                                                </div>
                                                <div>
                                                    <label className="font-medium text-muted-foreground">Academic Year</label>
                                                    <p className="text-lg">{profile.academicYear}</p>
                                                </div>
                                                <div>
                                                    <label className="font-medium text-muted-foreground">Phone</label>
                                                    <p className="text-lg">{profile.phone ?? '—'}</p>
                                                </div>
                                                <div>
                                                    <label className="font-medium text-muted-foreground">CGPA</label>
                                                    <p className="text-lg font-bold text-green-600">{profile.cgpa.toFixed(2)}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pt-4 border-t">
                                            <UpdateProfileForm
                                                studentId={profile.id}
                                                defaultValues={{
                                                    fullName: profile.fullName,
                                                    phone: profile.phone ?? '',
                                                    address: profile.address ?? '',
                                                    departmentId: '',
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

            <CourseDetailSheet
                courseId={selectedCourse?.courseId ?? null}
                open={!!selectedCourse}
                onOpenChange={(open) => !open && setSelectedCourse(null)}
                mode="student"
                studentEnrollmentId={selectedCourse?.enrollmentId}
                onChanged={refresh}
            />

            <NoticeDetailDialog
                notice={selectedNotice}
                open={!!selectedNotice}
                onOpenChange={(open) => !open && setSelectedNotice(null)}
            />
        </div>
    );
}
