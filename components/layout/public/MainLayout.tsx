import PublicFooter from "@/components/layout/public/Footer";
import PublicHeader from "@/components/layout/public/Header";
import { ReactNode } from "react";

const PublicMainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <PublicHeader />
      <div className="flex-1">{children}</div>
      <PublicFooter />
    </div>
  );
};

export default PublicMainLayout;
