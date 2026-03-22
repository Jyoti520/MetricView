import Header from "./Header";
function MainSection({ children, title }) {
  return (
    <div className="flex flex-col flex-1 min-w-0 scrollbar-none ">
      {title && <Header title={title} />}
      <main className="flex-1 overflow-y-auto">
        <div className="w-full mx-auto px-6 py-8">{children}</div>
      </main>
    </div>
  );
}

export default MainSection;
