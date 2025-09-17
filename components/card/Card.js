export default function Card({ title, content }) {
  return (
    <div className="
      w-[90vw] h-[120px]              /* mobile / tablet */
      sm:w-[85vw] md:w-[70vw]        /* mid screens */
      xl:w-[350px] xl:h-[140px]       /* desktop */
      bg-gradient-to-br from-[#4079ff] via-[#4099ff] to-[#40ffaa]
      rounded-[60px] shadow-lg
      transition-transform duration-300
      hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.7)]
      flex flex-col items-center justify-center
      p-4 text-center text-white
    ">
      <h2 className="text-xl sm:text-2xl md:text-3xl xl:text-3xl font-bold mb-1">{title}</h2>
      <p className="text-sm sm:text-base md:text-lg xl:text-lg font-medium">{content}</p>
    </div>
  );
}
