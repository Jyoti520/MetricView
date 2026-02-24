


export default function Header({title}) {

  return (
    <header className=' p-6 flex justify-between items-center text-gray-300 mb-2 text-xl z-10 dark'>
      <h3 className="text-xl sm:text-2xl">{title}</h3>
    </header>
  );
}


