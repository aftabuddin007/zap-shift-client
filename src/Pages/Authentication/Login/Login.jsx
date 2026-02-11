import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../../hooks/useAuth';
import { Link, useLocation, useNavigate } from 'react-router';
import SocialLogin from '../SocialLogin/SocialLogin';

const Login = () => {
  const location = useLocation()
const navigate = useNavigate()
const {register,handleSubmit,formState:{errors}}
 = useForm()
 const {signInUser}=useAuth()

 const handleLogin = (data)=>{
    console.log(data)
    signInUser(data.email,data.password)
    .then(res=>{
        console.log(res.user)
        navigate(location?.state || '/')

    })
    .catch(err=>{
        console.log(err.message)
    })
 }




    return (
        <div>
            <h3 className='text-3xl font-bold text-center'>Welcome Back</h3>
<p className='text-center '> </p>

           <form onSubmit={handleSubmit(handleLogin)}>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend">Please Login</legend>
{/* email */}
  <label  className="label">Email</label>
  <input {...register('email',{required:true})} type="email" className="input" placeholder="Email" />
  {errors.email?.type === 'required' && <p className='text-red-500'>Email is required</p>}
{/* password */}
  <label  className="label">Password</label>
  <input {...register('password',{required:true,minLength:6})} type="password" className="input" placeholder="Password" />
{
    errors.password?.type === 'minLength' && <p className='text-red-500'>Password must be 6 character</p>
}
  <button className="btn btn-neutral mt-4">Login</button>
          <p className='text-center'>New to Zap Shift <Link state={location.state} className='text-red-500' to='/auth/registration'>Register</Link></p> 
 <SocialLogin></SocialLogin>
</fieldset>

           </form>
          
        </div>
    );
};

export default Login;