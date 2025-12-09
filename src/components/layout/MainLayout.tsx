import React from "react";

type MainLayoutProps = {
  children: React.ReactNode;
};

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div>
      <main className="custom-container pt-4 md:pt-10 md:w-150">
        {children}
      </main>
    </div>
  );
}
