import React from "react";

const Divider = ({
  variant = "horizontal",
  label,
  className = "",
  ...props
}) => {
  const isVertical = variant === "vertical";

  if (label && !isVertical) {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        className={`flex items-center w-full my-4 ${className}`}
        {...props}
      >
        <div className="flex-grow h-px bg-gray-300 dark:bg-gray-700" />
        <span className="px-3 text-sm text-gray-500 dark:text-gray-400 shrink-0">
          {label}
        </span>
        <div className="flex-grow h-px bg-gray-300 dark:bg-gray-700" />
      </div>
    );
  }

  return (
    <div
      role="separator"
      aria-orientation={variant}
      className={
        isVertical
          ? `w-px self-stretch shrink-0 min-h-[1em] bg-gray-300 dark:bg-gray-700 mx-2 ${className}`
          : `w-full h-px bg-gray-300 dark:bg-gray-700 my-4 ${className}`
      }
      {...props}
    />
  );
};

export default Divider;
