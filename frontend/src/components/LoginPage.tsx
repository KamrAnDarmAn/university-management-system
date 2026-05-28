import { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { ArrowLeft, Moon, Sun, User, UserCheck, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import universityLogo from '../assets/8994e0da-2179-44e6-b14e-8fbaac0ed7a5.png';
import { Link, useLocation, useNavigate, useRoutes } from 'react-router-dom';
import { useSession } from '../store/useSession';
import { toast } from 'sonner';



export function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const session = useSession(state => state);
    const [credentials, setCredentials] = useState({
        id: '',
        password: '',
        role: ''
    });
    const navigate = useNavigate()
    const handleLogin = async (role: 'STUDENT' | 'FACULTY' | 'ADMIN') => {
        const loginResult = await session.login({ ...credentials, role })
        if (loginResult.success) {
            toast.success(loginResult.message)
            navigate(`/${role.toLocaleLowerCase()}/dashboard`)
            return;
        }

        toast.error(loginResult.message)


    };

    const demoCredentials = {
        student: { id: 'ST20263535', password: '12345678' },
        faculty: { id: 'FAC20264009', password: '12345678' },
        admin: { id: 'AD20263600', password: '123567899' }
    };

    return (
        <div className="min-h-screen bg-linear-to-br from-blue-50 via-green-50 to-purple-50 dark:from-blue-950 dark:via-green-950 dark:to-purple-950">
            {/* Header */}
            <header className="bg-background/80 backdrop-blur-md border-b sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex  items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="ghost" size="icon">
                            <Link to='/'>
                                <ArrowLeft className="h-5 w-5" />
                            </Link>
                        </Button>
                        <img src={universityLogo} alt="University" className="h-12 w-auto" />
                        <div>
                            <h1 className="text-lg font-bold">NorthEdge Portal</h1>
                            <p className="text-sm text-muted-foreground">Secure Login</p>
                        </div>
                    </div>
                    {/* <Button
                        variant="ghost"
                        size="icon"
                        onClick={onThemeToggle}
                    >
                        {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                    </Button> */}
                </div>
            </header>

            {/* Login Form */}
            <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4 py-12">
                <div className="w-full max-w-md">
                    <Card className="shadow-2xl border-2">
                        <CardHeader className="text-center pb-6 bg-linear-to-r from-green-600 to-blue-600 text-white rounded-t-lg">
                            <CardTitle className="text-2xl font-bold">Login to Portal</CardTitle>
                            <p className="text-green-100">Choose your role to continue</p>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <Tabs defaultValue="student" className="w-full flex flex-col">
                                <TabsList className="grid w-full grid-cols-3 mb-6">
                                    <TabsTrigger value="student" className="flex items-center gap-2">
                                        <User className="h-4 w-4" />
                                        Student
                                    </TabsTrigger>
                                    <TabsTrigger value="faculty" className="flex items-center gap-2">
                                        <UserCheck className="h-4 w-4" />
                                        Faculty
                                    </TabsTrigger>
                                    <TabsTrigger value="admin" className="flex items-center gap-2">
                                        <ShieldCheck className="h-4 w-4" />
                                        Admin
                                    </TabsTrigger>
                                </TabsList>

                                {/* Student Login */}
                                <TabsContent value="student" className="space-y-4">
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="student-id">Student ID</Label>
                                            <Input
                                                id="student-id"
                                                placeholder="Enter your student ID"
                                                value={credentials.id}
                                                onChange={(e) => setCredentials({ ...credentials, id: e.target.value })}
                                                className="bg-input-background py-5"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="student-password">Password</Label>
                                            <div className="relative">
                                                <Input
                                                    id="student-password"
                                                    type={showPassword ? "text" : "password"}
                                                    placeholder="Enter your password"
                                                    value={credentials.password}
                                                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                                    className="bg-input-background pr-10 py-5"
                                                />
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    className="absolute right-0 top-0 h-full px-3"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                >
                                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                </Button>
                                            </div>
                                        </div>
                                        <Button
                                            className="w-full bg-linear-to-r from-green-600 py-5 to-blue-600 hover:from-green-700 hover:to-blue-700"
                                            onClick={() => handleLogin('STUDENT')}
                                        >
                                            Login as Student
                                        </Button>
                                        <div className="text-center">
                                            <Badge variant="outline" className="text-xs">
                                                Demo: {demoCredentials.student.id} / {demoCredentials.student.password}
                                            </Badge>
                                        </div>
                                    </div>
                                </TabsContent>

                                {/* Faculty Login */}
                                <TabsContent value="faculty" className="space-y-4">
                                    <div className="space-y-4">
                                        <div className='space-y-2'>
                                            <Label htmlFor="faculty-id">Faculty ID</Label>
                                            <Input
                                                id="faculty-id"
                                                placeholder="Enter your faculty ID"
                                                value={credentials.id}
                                                onChange={(e) => setCredentials({ ...credentials, id: e.target.value })}
                                                className="bg-input-background py-5"
                                            />
                                        </div>
                                        <div className='space-y-2'>
                                            <Label htmlFor="faculty-password">Password</Label>
                                            <div className="relative">
                                                <Input
                                                    id="faculty-password"
                                                    type={showPassword ? "text" : "password"}
                                                    placeholder="Enter your password"
                                                    value={credentials.password}
                                                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                                    className="bg-input-background pr-10 py-5"
                                                />
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    className="absolute right-0 top-0 h-full px-3 py-5"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                >
                                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                </Button>
                                            </div>
                                        </div>
                                        <Button
                                            className="w-full bg-linear-to-r py-5 from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                                            onClick={() => handleLogin('FACULTY')}
                                        >
                                            Login as Faculty
                                        </Button>
                                        <div className="text-center">
                                            <Badge variant="outline" className="text-xs">
                                                Demo: {demoCredentials.faculty.id} / {demoCredentials.faculty.password}
                                            </Badge>
                                        </div>
                                    </div>
                                </TabsContent>

                                {/* Admin Login */}
                                <TabsContent value="admin" className="space-y-4">
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="admin-id">Admin ID</Label>
                                            <Input
                                                id="admin-id"
                                                placeholder="Enter your admin ID"
                                                value={credentials.id}
                                                onChange={(e) => setCredentials({ ...credentials, id: e.target.value })}
                                                className="bg-input-background py-5"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="admin-password">Password</Label>
                                            <div className="relative">
                                                <Input
                                                    id="admin-password"
                                                    type={showPassword ? "text" : "password"}
                                                    placeholder="Enter your password"
                                                    value={credentials.password}
                                                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                                    className="bg-input-background pr-10 py-5"
                                                />
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    className="absolute right-0 top-0 h-full px-3 py-5"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                >
                                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                </Button>
                                            </div>
                                        </div>
                                        <Button
                                            className="w-full bg-linear-to-r py-5 from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700"
                                            onClick={() => handleLogin('ADMIN')}
                                        >
                                            Login as Admin
                                        </Button>
                                        <div className="text-center">
                                            <Badge variant="outline" className="text-xs">
                                                Demo: {demoCredentials.admin.id} / {demoCredentials.admin.password}
                                            </Badge>
                                        </div>
                                    </div>
                                </TabsContent>
                            </Tabs>

                            <div className="mt-6 pt-6 border-t text-center space-y-2">
                                <p className="text-sm text-muted-foreground">
                                    Forgot your password? <Button variant="link" className="p-0 h-auto">Reset here</Button>
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Need help? Contact IT Support: support@universiy.edu.bd
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="mt-6 text-center">
                        <Badge variant="outline" className="bg-green-50 text-green-700 dark:bg-green-900 dark:text-green-300">
                            🔒 Secure SSL Encrypted Login
                        </Badge>
                    </div>
                </div>
            </div>
        </div>
    );
}