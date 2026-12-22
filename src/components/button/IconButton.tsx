import React, { type ReactNode } from "react";

type ColorVariant = "primary" | "secondary" | "success" | "warning" | "danger" | "info" | "light" | "dark";

interface IconButtonProps {
  icon: ReactNode;
  text?: string;
  variant?: ColorVariant;
  onClick?: () => void;
  className?: string;
  responsive?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  title?: string;
}

const IconButton: React.FC<IconButtonProps> = ({
  icon,
  text,
  variant = "primary",
  onClick,
  className = "",
  responsive = true,
  type = "button",
  disabled = false,
  title,
}) => {
  // Map variants to Tailwind classes
  const colorMap: Record<ColorVariant, string> = {
    primary: "bg-blue-700 hover:bg-blue-800 text-white",
    secondary: "bg-gray-500 hover:bg-gray-600 text-white",
    success: "bg-green-600 hover:bg-green-700 text-white",
    warning: "bg-amber-500 hover:bg-amber-500 text-white",
    danger: "bg-red-600 hover:bg-red-700 text-white",
    info: "bg-cyan-500 hover:bg-cyan-500 text-white",
    light: "bg-gray-200 hover:bg-gray-300 text-gray-800",
    dark: "bg-gray-800 hover:bg-gray-900 text-white",
  };

  const hasCustomRounded = /\brounded(?:-[^\s]+)?\b/.test(className);
  const baseClasses = `h-[34px] flex items-center justify-center text-sm ${
    hasCustomRounded ? "" : "rounded"
  } transition-colors cursor-pointer shrink-0`;
  const sizeClasses = text ? "px-3" : "w-[34px] p-0";
  const colorClasses = colorMap[variant];
  const disabledClasses = disabled ? "opacity-50 cursor-not-allowed" : "";

  return (
    <button
      type={type}
      title={title}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${sizeClasses} ${colorClasses} ${disabledClasses} ${className}`}
    >
      <span className="flex items-center justify-center text-base">
        {icon}
      </span>
      {text && (
        <span
          className={
            responsive ? "hidden sm:inline ml-1.5 font-medium" : "ml-1.5 font-medium"
          }
        >
          {text}
        </span>
      )}
    </button>
  );
};

export default IconButton;
