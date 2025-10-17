import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Categories</h2>
      </div>
      <nav className="sidebar-nav">
        <ul>
          <li><a href="#oils">Oils</a></li>
          <li><a href="#amelou">Amelou</a></li>
          <li><a href="#honey">Honey</a></li>
          <li><a href="#nuts">Nuts & Seeds</a></li>
          <li><a href="#all">All Products</a></li>
        </ul>
      </nav>
      <div className="sidebar-footer">
      
      </div>
    </div>
  );
}

export default Sidebar;