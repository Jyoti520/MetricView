


export default function Header({title}) {

  return (
    <header className='sticky top-0 z-10 backdrop-blur shrink-0 px-6 py-5 flex justify-between items-center text-gray-300'>
      <h3 className="text-lg sm:text-xl md:text-2xl font-medium">{title}</h3>
    </header>
  );
}


