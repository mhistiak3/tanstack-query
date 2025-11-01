const Error = ({ message }) => {
  return (
    <div className="  flex items-center justify-center h-screen bg-red-100">
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        <h2 className="text-2xl font-bold text-red-600 mb-4">
          An Error Occurred
        </h2>
        <p className="text-gray-700">
          {message || "Something went wrong. Please try again later."}
        </p>
      </div>
    </div>
  );
};

export default Error;
