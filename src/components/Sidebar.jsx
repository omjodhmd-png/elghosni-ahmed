function Sidebar({ goToManageProducts }) {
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

        <button onClick={goToManageProducts} className="manage-btn">Add product</button>
      </div>
    </div>
  );
}

export default Sidebar;