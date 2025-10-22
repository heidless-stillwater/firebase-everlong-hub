import { Logo } from "@/components/logo";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";

type AuthFormWrapperProps = {
    children: React.ReactNode;
    title: string;
    description: string;
    footerContent: React.ReactNode;
};

export function AuthFormWrapper({ children, title, description, footerContent }: AuthFormWrapperProps) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <div className="mb-4 flex justify-center">
                        <Link href="/">
                          <Logo />
                        </Link>
                    </div>
                    <CardTitle className="font-headline text-2xl">{title}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                </CardHeader>
                <CardContent>
                    {children}
                </CardContent>
            </Card>
            <div className="mt-4 text-center text-sm text-muted-foreground">
                {footerContent}
            </div>
        </div>
    );
}
