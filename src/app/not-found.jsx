import Link from "next/link";
const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-500 to-red-900 px-4">
      
      <div className="text-center max-w-lg">
        
        {/* 404 Number */}
        <h1 className="text-8xl font-extrabold text-red-950 tracking-widest">
          404
        </h1>

        {/* Title */}
        <h2 className="mt-4 text-2xl font-semibold text-gray-700">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="mt-2 text-red-500">
          Oops! The page you’re looking for doesn’t exist or has been moved.
        </p>

        {/* Button */}
        <Link href="/">
          <button className="mt-6 px-6 py-3 rounded-2xl bg-black text-white font-medium shadow-lg hover:bg-gray-800 transition-all duration-300">
            Go Back Home
          </button>
        </Link>

        {/* Extra design element */}
        <div className="mt-10 flex justify-center">
          <div className="w-24 h-24 rounded-full bg-black/10 blur-2xl"></div>
        </div>

      </div>
    </div>
    );
};

export default NotFound;