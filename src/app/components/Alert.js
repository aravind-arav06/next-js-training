const variantStyles = {
  error: {
    container: "bg-rose-50 border-rose-200 border-l-rose-500 text-rose-900",
    iconColor: "text-rose-500",
    description: "text-rose-800",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636"
      />
    ),
  },
  warning: {
    container: "bg-amber-50 border-amber-200 border-l-amber-500 text-amber-900",
    iconColor: "text-amber-500",
    description: "text-amber-800",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
      />
    ),
  },
  success: {
    container:
      "bg-emerald-50 border-emerald-200 border-l-emerald-500 text-emerald-900",
    iconColor: "text-emerald-500",
    description: "text-emerald-800",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
      />
    ),
  },
};

const Alert = ({ variant = "error", title, description, className = "" }) => {
  const styles = variantStyles[variant] || variantStyles.error;

  return (
    <div
      role="alert"
      className={`flex items-start gap-3 max-w-md w-full border border-l-4 rounded-lg p-4 shadow-sm ${styles.container} ${className}`}
    >
      <svg
        className={`w-5 h-5 shrink-0 mt-0.5 ${styles.iconColor}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        {styles.icon}
      </svg>

      <div>
        {title && <h3 className="text-sm font-semibold">{title}</h3>}
        {description && (
          <p className={`text-sm font-light mt-0.5 ${styles.description}`}>
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default Alert;
