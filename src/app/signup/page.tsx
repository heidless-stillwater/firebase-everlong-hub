import { AuthFormWrapper } from "@/components/auth/auth-form-wrapper";
import { SignUpForm } from "@/components/auth/signup-form";
import Link from "next/link";

export default function SignUpPage() {
    return (
        <AuthFormWrapper
            title="Create an Account"
            description="Join the community and get full access to the hub."
            footerContent={
                <>
                    Already have an account?{" "}
                    <Link href="/login" className="text-primary hover:underline">
                        Log in
                    </Link>
                </>
            }
        >
            <SignUpForm />
        </AuthFormWrapper>
    );
}
