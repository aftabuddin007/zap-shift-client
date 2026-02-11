import Logo from '../Logo/Logo';
import { Link } from 'react-router';
import { AuthContext } from '../../Context/AuthContext/AuthContext';
import useAuth from '../../hooks/useAuth';

const Header = () => {
const {user,logOut} = useAuth()


const handleLogOut = ()=>{
  logOut()
  .then(res=>{
    console.log('logOut')
  })
  .catch(err=>{
    console.log(err.message)
  })
}

const links = <>
    <li><Link> Services </Link></li>
    <li><Link to='/coverage'> Coverage </Link></li>
    <li><Link to='/auth'> About Us </Link></li>
    <li><Link> Pricing </Link></li>
    <li><Link to='/sendParcel'> Send Parcel </Link></li>

{
  user && <>
    <li><Link to='/dashboard/my-parcels'> My Parcels </Link></li>
  
  </>
}
</>







    return (
        <div>
            <div className=" max-w-7xl mx-auto navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {links}
      </ul>
    </div>
    <a className="btn btn-ghost text-xl"><Logo></Logo></a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {links}
    </ul>
  </div>
  <div className="navbar-end gap-3">
    {
      user ? <Link onClick={handleLogOut} to='' className="btn">LogOut</Link>:<Link to='/auth/login' className="btn">Login</Link>
    }
    <Link to ='/beARider' className='btn btn-primary'>Be a rider</Link>
  </div>
</div>
        </div>
    );
};

export default Header;