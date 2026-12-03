import { Check, House, ListTodo } from 'lucide-react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'

function Layout() {
  const location = useLocation()
  const isTasksPage = location.pathname.startsWith('/tasks')

  return (
    <div className="workspace">
      <aside className="sidebar">
        <NavLink className="brand" to="/" aria-label="Taskflow home">
          <span className="brand-mark"><Check size={19} strokeWidth={3} /></span>
          <span>taskflow</span>
        </NavLink>

        <p className="sidebar-label">WORKSPACE</p>
        <nav className="side-nav" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <House size={18} />
            <span>Home</span>
          </NavLink>
          <NavLink to="/tasks" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <ListTodo size={18} />
            <span>Tasks</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="avatar">JD</div>
          <div>
            <p className="profile-name">Jordan Davis</p>
            <p className="profile-role">Personal workspace</p>
          </div>
        </div>
      </aside>

      <div className="main-panel">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <strong>{isTasksPage ? 'Tasks' : 'Home'}</strong>
          </div>
          <div className="today-label">
            <span className="status-dot" />
            Your workspace
          </div>
        </header>
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
