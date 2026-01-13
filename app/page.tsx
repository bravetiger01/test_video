import VideoPlayer from './components/VideoPlayer';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-4xl flex-col items-center justify-center py-16 px-8 bg-white dark:bg-black gap-8">
        <h1 className="text-2xl font-semibold text-black dark:text-zinc-50">
          Video Stream
        </h1>
        
        <div className="w-full max-w-3xl">
          <VideoPlayer 
            src="/api/video" 
            className="shadow-xl"
          />
        </div>

        <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center max-w-md">
          Optimized video streaming with HTTP Range requests, lazy loading, and efficient caching.
        </p>
      </main>
    </div>
  );
}
