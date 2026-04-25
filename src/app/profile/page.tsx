import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { History, Save } from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
    // Mock user data
    const user = {
        name: 'Jane Doe',
        email: 'jane.doe@example.com',
    };
    const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');

    return (
        <div className="container mx-auto max-w-4xl px-4 py-8 md:px-6 md:py-12">
            <header className="mb-8">
                <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">My Profile</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Manage your account details and view your history.
                </p>
            </header>

            <div className="grid gap-8 md:grid-cols-3">
                <div className="md:col-span-1">
                    <Card>
                        <CardHeader>
                           <CardTitle>Actions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Link href="/profile/history" className="w-full">
                                <Button variant="outline" className="w-full justify-start">
                                    <History className="mr-2 h-4 w-4" />
                                    Scan History
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                </div>
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Personal Information</CardTitle>
                            <CardDescription>Update your personal details here.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center space-x-4">
                                <Avatar className="h-20 w-20">
                                    {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={user.name} data-ai-hint={userAvatar.imageHint}/>}
                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <Button variant="outline">Change Photo</Button>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" defaultValue={user.name} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="email">Email Address</Label>
                                <Input id="email" type="email" defaultValue={user.email} />
                            </div>
                             <Button>
                                <Save className="mr-2 h-4 w-4"/>
                                Save Changes
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
