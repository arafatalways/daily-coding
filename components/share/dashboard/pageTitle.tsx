import { ReactNode } from "react";

export default function PageTitle({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="bg-[#f3f5f6] p-4 rounded-md flex justify-between items-center mb-4 border">
      <h1 className="text-lg font-semibold">{title}</h1>
      {children}
    </div>
  );
}
