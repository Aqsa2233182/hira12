export default function HomePage() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Shining Project ✨</h1>
      <p className="mb-6 text-lg">This is the Home Page built with Next.js 15 & Tailwind CSS</p>
      <img 
        src="https://source.unsplash.com/800x400/?nature,light" 
        alt="Beautiful Nature"
        className="mx-auto rounded-2xl shadow-2xl border-4 border-white"
      />
    </div>
  )
}
