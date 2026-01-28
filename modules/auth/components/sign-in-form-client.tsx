import React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Chrome, Github } from "lucide-react";
import { signIn } from "@/auth";

async function handleGoogleSignIn() {
  "use server";
  await signIn("google");
}

async function handleGithubSignIn() {
  "use server";
  await signIn("github");
}

const SignInFormClient = () => {
  return (
    <Card className="w-full max-w-md sm:max-w-300px">

      <CardHeader className="py-0.5 space-y-0.2">
        <CardTitle className="text-sm sm:text-base text-center">
          Sign In
        </CardTitle>
        <CardDescription className="text-[11px] sm:text-xs text-center">
          Choose your preferred sign-in method
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-2 px-3 py-0.5">
        <form action={handleGoogleSignIn}>
          <Button
            type="submit"
            variant="outline"
            className="w-full h-7 sm:h-8 text-xs sm:text-sm"
          >
            <Chrome className="mr-2 h-4 w-4" />
            Google
          </Button>
        </form>

        <form action={handleGithubSignIn}>
          <Button
            type="submit"
            variant="outline"
            className="w-full h-7 sm:h-8 text-xs sm:text-sm"
          >
            <Github className="mr-2 h-4 w-4" />
            GitHub
          </Button>
        </form>
      </CardContent>

      <CardFooter className="py-1">
        <p className="text-[9px] sm:text-[10px] text-center text-gray-500 w-full leading-tight">
          By signing in, you agree to our{" "}
          <a href="#" className="underline">Terms</a> and{" "}
          <a href="#" className="underline">Privacy Policy</a>.
        </p>
      </CardFooter>

    </Card>
  );
};

export default SignInFormClient;
