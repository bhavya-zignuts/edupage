const Card = ({ children }) => {
  return (
    <div className="border p-4 rounded shadow hover:shadow-md transition">
      {children}
    </div>
  );
};

export default Card;