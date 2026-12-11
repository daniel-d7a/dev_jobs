import { ReactElement, ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  rounded?: boolean;
  Icon?: ReactElement;
}

export default function Button({ children, rounded, Icon }: ButtonProps) {
  return (
    <>
      <button
        className={`flex gap-1 bg-zinc-900 text-white py-2 px-4 ${rounded ? "rounded-full" : "rounded-md"}`}
      >
        {Icon ? Icon : null}
        {children}
      </button>
    </>
  );
}
