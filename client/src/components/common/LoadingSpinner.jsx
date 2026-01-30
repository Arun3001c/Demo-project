const LoadingSpinner = ({ fullScreen = false, size = 'md', text = 'Loading...' }) => {
  const sizeClasses = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-16 h-16 border-4',
  };

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="text-center">
          <div
            className={`${sizeClasses[size]} border-gray-200 border-t-primary rounded-full animate-spin mx-auto`}
          />
          {text && <p className="mt-4 text-secondary font-medium">{text}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">
      <div className="text-center">
        <div
          className={`${sizeClasses[size]} border-gray-200 border-t-primary rounded-full animate-spin mx-auto`}
        />
        {text && <p className="mt-4 text-gray-500">{text}</p>}
      </div>
    </div>
  );
};

export default LoadingSpinner;
