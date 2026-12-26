import "./Pager.css";

function Pager({ count = 3, active = 0 }) {
  return (
    <div className="pager">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={index === active ? "pager__dot pager__dot--active" : "pager__dot"}
        />
      ))}
    </div>
  );
}

export default Pager;
