import { AuthForm } from "@/components/auth-form";

export const metadata = { title: "Get started" };

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
