import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useLoaderData, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import useAuth from '../../hooks/useAuth';

const SendParcel = () => {
  const navigate = useNavigate()
  const {user}=useAuth()
  // console.log(user)
    const serviceCenters = useLoaderData()
    const regionsDuplicate = serviceCenters.map(centers=>centers.region)
    // console.log(regionsDuplicate)
const regions = [...new Set(regionsDuplicate)]
// console.log(regions)
const districtsByRegion = (region)=>{
    const regionDistricts = serviceCenters.filter(c => c.region === region)
    const districts = regionDistricts.map(d=>d.district)
    return districts;
}






const {register,control,handleSubmit,}= useForm()
  // formState:{errors}}
const axiosSecure = useAxiosSecure()


const senderRegion = useWatch({control,name:'senderRegion'})
const receiverRegion = useWatch({control,name:'receiverRegion'})
 const handleSendParcel = (data)=>{
console.log(data)
const isDocument = data.parcelType === 'document';

const isSameDistrict = data.senderDistrict === data.receiverDistrict 
const parcelWeight = parseFloat(data.parcelWeight)
let cost = 0
if(isDocument){
  cost = isSameDistrict ? 60: 80;

}else{
  if(parcelWeight < 3){
  cost = isSameDistrict ? 110 : 150;
}else{
  const miniCharge = isSameDistrict ? 110: 150;
  const extraWeight = parcelWeight - 3;
  const extraCharge = isSameDistrict ? (extraWeight * 40) : (extraWeight * 40 + 40);
   cost = miniCharge + extraCharge;

}
 }
 console.log(cost)
 data.cost = cost
 Swal.fire({
  title: "Agree With the cost?",
  text: `You Will be charged ${cost}BDT`,
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Confirm & continue payment!"
}).then((result) => {
  if (result.isConfirmed) {

    axiosSecure.post('/parcels',data)
  .then(res=>{
    console.log(res.data)
    if(res.data.insertedId){
      navigate('/dashboard/my-parcels')
      Swal.fire({
        position:'top-end',
        icon:'success',
        title:'parcel has created. Please Pay',
        showConfirmButton:false,
        timer:2500
      });
      }
    })
    
  }
});
 }





    return (
        <div>
            <div className="max-w-6xl mx-auto p-6 bg-white shadow-md rounded-md">
      <h1 className="text-3xl font-bold mb-2">Send A Parcel</h1>
      <p className="text-gray-600 mb-6">Enter your parcel details</p>

      {/* FORM START */}
      <form onSubmit={handleSubmit(handleSendParcel)}>

        {/* Document Type */}
        <div className="flex gap-6 mb-6">
          <label className="flex items-center gap-2">
            <input type="radio" {...register('parcelType')}  defaultChecked className="radio" value='document'/>
            Document
          </label>

          <label className="flex items-center gap-2">
            <input type="radio" {...register('parcelType')}  className="radio" value='non-document' />
            Non-Document
          </label>
        </div>

        {/* Parcel Info */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="flex flex-col gap-1">
            <label className="font-medium">Parcel Name</label>
            <input type="text" {...register('parcelName')} className="input input-bordered" placeholder="Parcel Name" />
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-medium">Parcel Weight (KG)</label>
            <input type="number" {...register('parcelWeight')} className="input input-bordered" placeholder="Parcel Weight (KG)" />
          </div>
        </div>

        {/* Sender & Receiver */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* Sender Details */}
          <div>
            <h2 className="font-bold text-lg mb-3">Sender Details</h2>

            <div className="flex flex-col gap-3">
              <input type="text" {...register('senderName')} defaultValue={user?.displayName
} className="input input-bordered" placeholder="Sender Name" />
              <input type="email" {...register('senderEmail')} defaultValue={user?.email} className="input input-bordered" placeholder="Sender Email" />
              <fieldset className="fieldset">
  <legend className="fieldset-legend">Regions</legend>
  <select {...register('senderRegion')} defaultValue="Pick a Regions" className="select">
    <option disabled={true}>Pick a Regions</option>
   {
    regions.map((region,index)=><option key={index} value={region}>{region}</option>)
   }
    
    
  </select>
  
</fieldset>
<fieldset className="fieldset">
  <legend className="fieldset-legend">Districts</legend>
  <select {...register('senderDistrict')} defaultValue="Pick a districts" className="select">
    <option disabled={true}>Pick a Districts</option>
   {
    districtsByRegion(senderRegion).map((region,index)=><option key={index} value={region}>{region}</option>)
   }
    
    
  </select>
  
</fieldset>



              <input type="number" {...register('senderPhone')}  className="input input-bordered" placeholder="Sender Phone No" />

              

              <textarea
              {...register('senderNotes')}
                className="textarea textarea-bordered"
                placeholder="Pickup Instruction"
              ></textarea>
            </div>
          </div>

          {/* Receiver Details */}
          <div>
            <h2 className="font-bold text-lg mb-3">Receiver Details</h2>

            <div className="flex flex-col gap-3">
              <input type="text" {...register('receiverName')} className="input input-bordered" placeholder="Receiver Name" />
              <input type="email" {...register('receiverEmail')} className="input input-bordered" placeholder="Receiver Email" />
              
   {/* receiver regions */}
              <fieldset className="fieldset">
  <legend className="fieldset-legend">Receiver Regions</legend>
  <select {...register('receiverRegion')} defaultValue="Pick a Regions" className="select">
    <option disabled={true}>Pick a Regions</option>
   {
    regions.map((region,index)=><option key={index} value={region}>{region}</option>)
   }
  </select>
</fieldset>
{/* receiver districts */}
<fieldset className="fieldset">
  <legend className="fieldset-legend">Receiver Districts</legend>
  <select {...register('receiverDistrict')} defaultValue="Pick a districts" className="select">
    <option disabled={true}>Pick a Districts</option>
   {
    districtsByRegion(receiverRegion).map((region,index)=><option key={index} value={region}>{region}</option>)
   }
    
    
  </select>
  
</fieldset>
<input type="text" {...register('receiverAddress')} className="input input-bordered" placeholder="Receiver Address" />
<input type="number" {...register('receiverPhone')} className="input input-bordered" placeholder="Receiver Phone No" />

              <textarea {...register('receiverNotes')}
                className="textarea textarea-bordered"
                placeholder="Delivery Instruction"
              ></textarea>
            </div>
          </div>

        </div>

        {/* Submit Button */}
        <div className="mt-10">
          <button type="submit" className="btn bg-green-500 text-white hover:bg-green-600 w-full md:w-auto">
            Proceed to Confirm Booking
          </button>
        </div>

      </form>
      {/* FORM END */}

    </div>
        </div>
    );
};

export default SendParcel;