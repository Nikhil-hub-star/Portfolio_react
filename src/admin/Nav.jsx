import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import Styles from './Admin.module.css'
const Nav = () => {
    const navigate=useNavigate();
    const handleLogout=()=>{
        window.localStorage.removeItem("token");
        navigate("/login")
    }
  return (
   <>
   <nav className={Styles.main}>
    <article className={Styles.a}>
         <h1>Admin</h1>
    </article>
    <aside className={Styles.a1}>
        <ul>
            <li>
                <Link to="/admin/create">Create</Link>
            </li>
            <li>
                <Link to="/admin/view">View</Link>
            </li>
            <li>
                <button onClick={handleLogout}>Logout</button>
            </li>
        </ul>
    </aside>
   </nav>
   <Outlet/>
   </>
  )
}

export default Nav