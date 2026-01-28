import SignInFormClient from "@/modules/auth/components/sign-in-form-client";
import Image from "next/image";
import React from "react";

const Page = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-2 px-4">

      {/* Responsive Bigger Image */}
      <div className="relative w-40 h-40 sm:w-48 sm:h-48">
        <Image
          src="/login.svg"
          alt="Login Image"
          fill
          className="object-contain"
          priority
        />
      </div>

      <SignInFormClient />
    </div>
  );
};

export default Page;
