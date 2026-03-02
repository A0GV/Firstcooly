function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">Mi perros fav</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Adolfo</span>
          <div className="w-8 h-8 bg-indigo-600 rounded-full"></div>
        </div>
      </div>
    </header>
  );
}

export default Header;
