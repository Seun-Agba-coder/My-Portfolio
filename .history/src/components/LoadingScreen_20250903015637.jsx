

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center min-h-screen bg-black flex-col ">
      <div className="text-white text-4xl font-mono font-bold">Hello World <span className="animate-blink ml-1"> | </span></div>

      <div className="w-[200px] h-[2px] bg-gray-000 rounded relative overflow-hidden mt-4">
    q   <div className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-white to-transparent animate-loading"></div>
      </div>
    </div>
  );
}