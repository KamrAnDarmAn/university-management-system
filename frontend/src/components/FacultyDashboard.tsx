import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
    Users, BookOpen, Calendar,
    FileText, BarChart, Clock
} from 'lucide-react';
import { useSession } from '../store/useSession';
import { useFacultyDashboard } from '../hooks/use-faculty-dashboard';
import { DashboardError, DashboardLoading } from './DashboardLoading';
import {
    AddCourseForm,
    AddResearchProjectForm,
    CreateAssignmentForm,
    MarkAttendanceForm,
    PostNoticeForm,
} from './forms';
import { CourseDetailSheet } from './courses/course-detail-sheet';
import Navbar from './Navbar';
import { NoticeDetailDialog } from './notices/notice-detail-dialog';

export function FacultyDashboard() {
    const session = useSession();
    const facultyProfileId = (session.user as { id?: string } | null)?.id;
    const { loading, error, data, refresh } = useFacultyDashboard(facultyProfileId);
    const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
    const [selectNotice, setSelectNotice] = useState(null)
    if (loading) {
        return (
            <div className="min-h-screen bg-background">
                <DashboardLoading label="Loading faculty portal..." />
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="min-h-screen bg-background">
                <DashboardError message={error ?? 'No faculty data'} onRetry={refresh} />
            </div>
        );
    }

    const { profile, stats, courses, coursePerformance, recentActivities, upcomingTasks, research } = data;
    console.log('NOTICES: ', stats.notices)

    return (
        <div className="min-h-screen bg-background">
            <Navbar title='Faculty Portal' description={`Welcome back, ${profile.fullName}`} />

            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <div className="lg:col-span-1">
                        <Card className="mb-6">
                            <CardHeader className="text-center">
                                <Avatar className="h-24 w-24 mx-auto mb-4">
                                    <AvatarImage src={profile.profilePicture ?? undefined} />
                                    <AvatarFallback className="text-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                                        {profile.fullName.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                </Avatar>
                                <CardTitle className="text-lg">{profile.fullName}</CardTitle>
                                <p className="text-sm text-muted-foreground">{profile.employeeId}</p>
                                <Badge className="mt-2 bg-gradient-to-r from-purple-600 to-pink-600">
                                    {profile.jobTitle}
                                </Badge>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground">Department</label>
                                    <p className="text-sm">{profile.department}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground">Experience</label>
                                    <p className="text-sm">{profile.experienceYears} years</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4 pt-2">
                                    <div className="text-center">
                                        <p className="text-lg font-bold text-purple-600">{stats.courses}</p>
                                        <p className="text-xs text-muted-foreground">Courses</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-lg font-bold text-pink-600">{stats.students}</p>
                                        <p className="text-xs text-muted-foreground">Students</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Quick Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 flex flex-col">
                                <CreateAssignmentForm defaultFacultyId={facultyProfileId} />
                                <MarkAttendanceForm />
                                <PostNoticeForm defaultPostedById={facultyProfileId} />
                                <Button variant="outline" className="w-full justify-start" onClick={refresh}>
                                    <BarChart className="h-4 w-4 mr-2" />
                                    Refresh Data
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="lg:col-span-3">
                        <Tabs defaultValue="overview" className="w-full flex flex-col">
                            <TabsList className="grid w-full grid-cols-5 mb-6">
                                <TabsTrigger value="overview">Overview</TabsTrigger>
                                <TabsTrigger value="courses">Courses</TabsTrigger>
                                <TabsTrigger value="students">Students</TabsTrigger>
                                <TabsTrigger value="schedule">Schedule</TabsTrigger>
                                <TabsTrigger value="research">Research</TabsTrigger>
                            </TabsList>

                            <TabsContent value="overview" className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200 dark:border-purple-800">
                                        <CardContent className="p-6 text-center">
                                            <BookOpen className="h-8 w-8 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
                                            <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">{stats.courses}</p>
                                            <p className="text-sm text-purple-600 dark:text-purple-400">Active Courses</p>
                                        </CardContent>
                                    </Card>
                                    <Card className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-950 dark:to-pink-900 border-pink-200 dark:border-pink-800">
                                        <CardContent className="p-6 text-center">
                                            <Users className="h-8 w-8 text-pink-600 dark:text-pink-400 mx-auto mb-2" />
                                            <p className="text-2xl font-bold text-pink-700 dark:text-pink-300">{stats.students}</p>
                                            <p className="text-sm text-pink-600 dark:text-pink-400">Total Students</p>
                                        </CardContent>
                                    </Card>
                                    <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
                                        <CardContent className="p-6 text-center">
                                            <FileText className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                                            <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{stats.assignments}</p>
                                            <p className="text-sm text-blue-600 dark:text-blue-400">Assignments</p>
                                        </CardContent>
                                    </Card>
                                    <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800">
                                        <CardContent className="p-6 text-center">
                                            <BarChart className="h-8 w-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
                                            <p className="text-2xl font-bold text-green-700 dark:text-green-300">{stats.avgRating.toFixed(1)}</p>
                                            <p className="text-sm text-green-600 dark:text-green-400">Avg Rating</p>
                                        </CardContent>
                                    </Card>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <Clock className="h-5 w-5 text-blue-500" />
                                                Recent Activities
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-3">
                                            {recentActivities.length === 0 ? (
                                                <p className="text-sm text-muted-foreground text-center py-4">No recent activities</p>
                                            ) : (
                                                recentActivities.map((activity, index) => (
                                                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent">
                                                        <div className="w-2 h-2 rounded-full mt-2 bg-blue-500" />
                                                        <div className="flex-1">
                                                            <h4 className="font-medium">{activity.description}</h4>
                                                            <p className="text-sm text-muted-foreground">{activity.time}</p>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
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
                                            {upcomingTasks.length === 0 ? (
                                                <p className="text-sm text-muted-foreground text-center py-4">No upcoming tasks</p>
                                            ) : (
                                                upcomingTasks.map((task, index) => (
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
                                                ))
                                            )}
                                        </CardContent>
                                    </Card>
                                </div>

                                <Card>
                                    <CardHeader>
                                        <CardTitle>Your Notices</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {stats.notices.length === 0 ? (
                                            <p className="text-sm text-muted-foreground text-center py-4">No course performance data yet</p>
                                        ) : (
                                            stats.notices.map((notice) => (
                                                <button
                                                    key={notice.id}
                                                    type="button"
                                                className={`w-full text-left p-4 border rounded-lg hover:bg-accent ${notice.priority === 'HIGH' ? 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950' : ''}`}
                                                    onClick={() => setSelectNotice({ ...notice, urgent: notice.priority === 'HIGH', userRole: session.user && session.user.user.role })}
                                                >
                                                    <h4 className="font-medium flex items-center gap-2 flex-wrap">
                                                        {notice.title}
                                                        {notice.priority === 'HIGH' && <Badge variant="destructive" className="text-xs">Urgent</Badge>}
                                                        <Badge variant="outline" className="text-xs">{notice.type}</Badge>
                                                    </h4>
                                                    <p className="text-sm text-muted-foreground mt-1">{notice.date}</p>
                                                    <p className="text-sm mt-2 line-clamp-2">{notice.content}</p>
                                                </button>
                                            ))
                                        )}
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Course Performance Overview</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {coursePerformance.length === 0 ? (
                                            <p className="text-sm text-muted-foreground text-center py-4">No course performance data yet</p>
                                        ) : (
                                            <div className="space-y-4">
                                                {coursePerformance.map((perf, index) => (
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
                                        )}
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="courses" className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-bold">My Courses</h2>
                                    <AddCourseForm defaultFacultyId={facultyProfileId} />
                                </div>

                                {courses.length === 0 ? (
                                    <Card className="p-8 text-center text-muted-foreground">
                                        No courses yet. Add your first course to get started.
                                    </Card>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {courses.map((course) => (
                                            <Card
                                                key={course.id}
                                                className="border-2 hover:shadow-lg transition-all duration-300 cursor-pointer"
                                                onClick={() => setSelectedCourseId(course.id)}
                                            >
                                                <CardHeader>
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <CardTitle className="text-lg">{course.code}</CardTitle>
                                                            <p className="text-muted-foreground">{course.name}</p>
                                                        </div>
                                                        <Badge variant="outline">{course.studentCount} Students</Badge>
                                                    </div>
                                                </CardHeader>
                                                <CardContent className="space-y-4">
                                                    <div>
                                                        <p className="text-sm text-muted-foreground">Schedule</p>
                                                        <p className="font-medium">{course.schedule}</p>
                                                    </div>
                                                    <div className="text-sm text-muted-foreground">
                                                        {course.semester} · {course.credits} credits · {course.assignmentCount} assignments
                                                    </div>
                                                    <p className="text-xs text-primary font-medium pt-1">Click to manage course →</p>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                )}
                            </TabsContent>

                            <TabsContent value="students" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Student Management</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            <div className="flex flex-wrap gap-4">
                                                <MarkAttendanceForm trigger={<Button variant="outline">Mark Attendance</Button>} />
                                            </div>
                                            <div className="space-y-3">
                                                {courses.map((course) => (
                                                    <button
                                                        key={course.id}
                                                        type="button"
                                                        className="w-full flex items-center justify-between p-4 border rounded-lg hover:bg-accent text-left"
                                                        onClick={() => setSelectedCourseId(course.id)}
                                                    >
                                                        <div>
                                                            <h4 className="font-medium">{course.code} — {course.name}</h4>
                                                            <p className="text-sm text-muted-foreground">{course.studentCount} enrolled students</p>
                                                        </div>
                                                        <Badge variant="outline">{course.attendance} attendance</Badge>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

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
                                            {courses.map((course) => (
                                                <button
                                                    key={course.id}
                                                    type="button"
                                                    className="w-full flex items-center justify-between p-4 border rounded-lg hover:bg-accent text-left"
                                                    onClick={() => setSelectedCourseId(course.id)}
                                                >
                                                    <div>
                                                        <h4 className="font-medium">{course.code} - {course.name}</h4>
                                                        <p className="text-sm text-muted-foreground">{course.schedule}</p>
                                                    </div>
                                                    <Badge variant="outline">{course.studentCount} Students</Badge>
                                                </button>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="research" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Research & Publications</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <Card className="text-center p-6">
                                                <h3 className="text-2xl font-bold text-blue-600">{research.publications}</h3>
                                                <p className="text-muted-foreground">Publications</p>
                                            </Card>
                                            <Card className="text-center p-6">
                                                <h3 className="text-2xl font-bold text-green-600">{research.ongoingProjects}</h3>
                                                <p className="text-muted-foreground">Ongoing Projects</p>
                                            </Card>
                                            <Card className="text-center p-6">
                                                <h3 className="text-2xl font-bold text-purple-600">{research.collaborations}</h3>
                                                <p className="text-muted-foreground">Collaborations</p>
                                            </Card>
                                        </div>

                                        {research.projects.length > 0 && (
                                            <div className="space-y-2">
                                                <h4 className="font-medium">Projects</h4>
                                                {research.projects.map((p) => (
                                                    <div key={p.id} className="p-3 border rounded-lg flex justify-between">
                                                        <span>{p.title}</span>
                                                        <Badge variant="outline">{p.status}</Badge>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {research.publicationList.length > 0 && (
                                            <div className="space-y-2">
                                                <h4 className="font-medium">Publications</h4>
                                                {research.publicationList.map((p) => (
                                                    <div key={p.id} className="p-3 border rounded-lg">
                                                        <p className="font-medium">{p.title}</p>
                                                        <p className="text-sm text-muted-foreground">{p.journal} · {p.year}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        <div className="pt-4">
                                            <AddResearchProjectForm defaultFacultyId={facultyProfileId} />
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            </div>

            <CourseDetailSheet
                courseId={selectedCourseId}
                open={!!selectedCourseId}
                onOpenChange={(open) => !open && setSelectedCourseId(null)}
                mode="faculty"
                facultyId={facultyProfileId}
                onChanged={refresh}
            />
            <NoticeDetailDialog
                notice={selectNotice}
                open={!!selectNotice}
                referesh={refresh}
                onOpenChange={(open) => !open && setSelectNotice(null)}
            />
        </div>
    );
}
