import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../../hooks/useAuth';
import { Link, useLocation, useNavigate } from 'react-router';
import SocialLogin from '../SocialLogin/SocialLogin';
import axios from 'axios';

const Signup = () => {
    const {register,handleSubmit,formState:{errors}}=useForm()
    const {registerUser,updateUserProfile}= useAuth()
    const location = useLocation()
    const navigate = useNavigate()
    const handleSignup = (data)=>{
        registerUser(data.email,data.password)
        
        .then(()=>{
            
            
            const profileIMG = data.photo[0]
            console.log(profileIMG)
            const formData = new FormData()
            formData.append('image',profileIMG)
            const Imgurl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_apiKEY}`
            return axios.post(Imgurl,formData)
        
            .then(res=>{
                console.log(res.data.data.url)
                const userProfile = {
                    displayName:data.name,
                    photoURL:res.data.data.url
                }
                return updateUserProfile(userProfile)
                .then(res=>{
                    console.log(res)
                    navigate(location?.state || '/')
                })
                .catch(err=>{
                    console.log(err.message)
                })
            })

        })
        .catch(err=>{
            console.log(err.message)
        })
    }
   
    return (
        <div>
            <form onSubmit={handleSubmit(handleSignup)}>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend">Pleaser SignUp</legend>
{/* name */}
  <label className="label">Name</label>
  <input {...register('name',{required:true})} type="text" className="input" placeholder="Enter Your Name" />
{/* photo */}
  <label className="label">Photo</label>
  <input {...register('photo',{required:true})} type="file" className="file-input" placeholder="Photo" />
{/* email */}
  <label className="label">Email</label>
  <input {...register('email',{required:true})} type="email" className="input" placeholder="Email" />
  {errors.email?.type === 'required' && <p className='text-red-500'>Email is required</p>}

  <label className="label">Password</label>
  <input {...register('password',{required:true,
    minLength:6,
    pattern:/^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*()_+\-={}[\]|:;"'<>,.?/]).{8,}$/
  })} type="password" className="input" placeholder="Password" />
  {errors.password?.type === 'required' && <p className='text-red-500'>password is required</p>}
    {errors.password?.type === 'minLength' && <p className='text-red-500'>password must be 6 character</p>}
{
    errors.password?.type === 'pattern' && <p className='text-red-500'>Password must have at least  1 uppercase 1 lowercase 1 number 1 special character</p>
}

  <button className="btn btn-neutral mt-4">Signup</button>
          <p className='text-center'>Already have an Account please <Link state={location.state} className='text-red-500' to='/auth/login'>Login</Link></p> 
            <SocialLogin></SocialLogin>

</fieldset>
            </form>
        </div>
    );
};

export default Signup;