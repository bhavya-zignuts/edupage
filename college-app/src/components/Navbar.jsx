const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4 sticky top-0">
      <div className="max-w-5xl mx-auto flex justify-between">
        <h1 className="font-bold">My College</h1>
        <div className="space-x-4">
          <a href="#courses">Courses</a>
          <a href="#fees">Fees</a>
          <a href="#admissions">Admissions</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;