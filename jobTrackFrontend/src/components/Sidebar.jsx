import { NavLink } from 'react-router-dom'

const Sidebar = () => {

  const navItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
    },
    {
      name: 'Jobs',
      path: '/jobs',
    },
    {
      name: 'Analytics',
      path: '/analytics',
    },
    {
      name: 'Resume',
      path: '/resume',
    },
  ]

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col">

      <div className="p-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold">
          JobTrack
        </h1>
      </div>

      <nav className="flex-1 p-4 space-y-2">

        {navItems.map((item) => (

          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg transition ${
                isActive
                  ? 'bg-slate-700'
                  : 'hover:bg-slate-800'
              }`
            }
          >
            {item.name}
          </NavLink>

        ))}

      </nav>

    </aside>
  )
}

export default Sidebar