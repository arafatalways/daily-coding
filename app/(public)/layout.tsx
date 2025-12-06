import PublicMainLayout from "@/components/layout/public/MainLayout";
import { ReactNode } from "react";

const Publiclayout = ({ children }: { children: ReactNode }) => {
  return (
    <div>
      <PublicMainLayout>{children}</PublicMainLayout>
    </div>
  );
};

export default Publiclayout;
