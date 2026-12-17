import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

function Container({ children, className = "" }: ContainerProps) {
  return (
    <main id="main-content" className={`mx-auto w-[92vw] xl:w-[65vw] max-w-[1600px] ${className}`}>
      {children}
    </main>
  );
}

export default Container;
