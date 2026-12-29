import { ReactNode } from "react";
import BrandMark from "./BrandMark";

interface AuthLayoutProps {
  subtitle: string;
  cardTitle: string;
  cardDescription: string;
  children: ReactNode;
}

const AuthLayout = ({ subtitle, cardTitle, cardDescription, children }: AuthLayoutProps) => {
  return (
    <div
      className=" min-h-screen flex items-center justify-center w-full"
      style={{ background: "linear-gradient(160deg, #19343b33, #faf7f1, #b8812433)" }}
    >
      <div className="w-full mx-auto px-4 py-8 max-w-sm sm:max-w-md">
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-1 text-center">
            <BrandMark tone="dark" className="mb-3" />
            <h1 className="text-xl sm:text-2xl font-bold text-base-color">Admin Portal</h1>
            <p className="text-sm text-secondbase-color">{subtitle}</p>
          </div>

          <div className="w-full bg-white rounded-xl border border-border shadow-sm p-6 sm:p-8">
            <h2 className="text-lg font-bold text-base-color">{cardTitle}</h2>
            <p className="text-sm text-secondbase-color mt-1 mb-6">{cardDescription}</p>
            {children}
          </div>

          <p className="text-xs text-secondbase-color">
            &copy; {new Date().getFullYear()} Diamond Club Vacations. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
