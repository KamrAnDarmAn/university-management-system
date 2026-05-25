import React from 'react'
import { Button } from './ui/button'
import universityLogo from '../assets/8994e0da-2179-44e6-b14e-8fbaac0ed7a5.png';
import { Bell, LogOut, Moon, Sun } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ModeToggle } from './mode-toggle';
import { useSession } from '../store/useSession';
import { string } from 'zod';


interface NavbarProps {
    title: string;
    description: string;
}

const Navbar = ({ title, description }: NavbarProps) => {
    const session = useSession();
    const navigate = useNavigate();

    return (
        <header className="bg-background/80 backdrop-blur-md border-b sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <img src={universityLogo} alt="University" className="h-12 w-auto" />
                    <div>
                        {/* <h1 className="text-lg font-bold">University</h1>
                        <p className="text-sm text-muted-foreground">Knowledge for Innovation and Change</p> */}
                        <h1 className="text-lg font-bold">{title}</h1>
                        <p className="text-sm text-muted-foreground">{description}</p>
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <ModeToggle />
                    {session.user ? <>
                        <div className="flex items-center space-x-4">
                            <Button variant="ghost" size="icon" className="relative">
                                <Bell className="h-5 w-5" />
                            </Button>
                            <Button variant="ghost" onClick={() => {
                                session.logout();
                                navigate('/');
                            }} className="flex items-center gap-2">
                                <LogOut className="h-4 w-4" />
                                Logout
                            </Button>
                        </div>
                    </> : (
                        <Button className="bg-linear-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                            <Link to='/login'>
                                Login Portal
                            </Link>
                        </Button>
                    )}
                </div>
            </div>
        </header>
    )
}

export default Navbar