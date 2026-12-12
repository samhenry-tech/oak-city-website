import type { ReactNode } from "react";
import { container } from "../ui";

type ContainerProps = {
  as?: "div" | "header" | "section";
  className?: string;
  children: ReactNode;
};

export function Container({ as: Tag = "div", className = "", children }: ContainerProps) {
  return <Tag className={`${container} ${className}`.trim()}>{children}</Tag>;
}
