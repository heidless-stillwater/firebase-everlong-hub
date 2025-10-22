import { AuthFormWrapper } from "@/components/auth/auth-form-wrapper";
import { LoginForm } from "@/components/auth/login-form";
import Link from "next/link";

export default function LoginPage() {
    return (
        <AuthFormWrapper
            title="Welcome Back"
            description="Enter your credentials to access your account."
            footerContent={
                <>
                    Don&apos;t have an account?{" "}
                    <Link href="/signup" className="text-primary hover:underline">
                        Sign up
                    </Link>
                </>
            }
        >
            <LoginForm />
        </AuthFormWrapper>
    );
}
