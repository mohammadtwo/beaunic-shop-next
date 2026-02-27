import { Footer } from "./footer/footer";
import { Header } from "./header/header";
import { ReactNode } from "react";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex flex-col w-full">
      <Header />
      <div className="flex-1 ">{children}</div>

      <Footer />
    </div>
  );
}
