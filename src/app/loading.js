const Loader = ({ size = "h-8 w-8", color = "border-indigo-950" }) => {
  return (
    <div role="status" className="inline-flex items-center justify-center">
      <div
        className={`${size} animate-spin rounded-full border-4 border-gray-200 border-t-transparent ${color}`}
      />
      <span className="sr-only">Loading...</span>
    </div>
  );
}

export default Loader