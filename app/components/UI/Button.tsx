import { cn } from "cn";
import { ReactElement, ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  rounded?: boolean;
  Icon?: ReactElement;
  IconPosition?: "start" | "end";
  disabled?: boolean;
  onClick?: () => void;
  type?: "Default" | "Ghost" | "Outline";
  className?: string;
  href?: string;
}

const ButtonStyles: Record<NonNullable<ButtonProps["type"]>, string> = {
  Default: "bg-zinc-900 text-white",
  Ghost: "text-zinc-900",
  Outline: "text-zinc-900 border-2 borded-zinc-900 bg-white",
};

function getButtonStyles(type?: ButtonProps["type"]): string {
  return ButtonStyles[type ?? "Default"];
}

export default function Button({
  children,
  rounded,
  Icon,
  IconPosition = "start",
  type,
  disabled,
  className = "",
  href,
  onClick,
}: ButtonProps) {
  const props = {
    disabled: disabled,
    onClick: onClick,
    className: cn(
      "flex justify-center gap-1 cursor-pointer py-2 px-4 ",
      getButtonStyles(type),
      rounded ? "rounded-full" : "rounded-md",
      className,
    ),
  };
  const getChildren = () => {
    return (
      <>
        {Icon && IconPosition == "start" ? Icon : null}
        {children}
        {Icon && IconPosition === "end" ? Icon : null}
      </>
    );
  };

  return (
    <>
      {href ? (
        <a {...props} href={href} target="_blank">
          {getChildren()}
        </a>
      ) : (
        <button {...props}> {getChildren()}</button>
      )}
    </>
  );
}
