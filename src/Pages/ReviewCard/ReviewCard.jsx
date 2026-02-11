import React from 'react';

const ReviewCard = ({revie}) => {
    const {userName,review,
user_photoURL}=revie
    return (
        <div>
            <div className="bg-white rounded-2xl shadow p-6 w-full max-w-md border">
      {/* Quote Icon */}
      <div className="text-4xl text-[#9EDBD0] mb-3">❝</div>

      {/* Message */}
      <p className="text-gray-600 text-sm leading-relaxed mb-6">
       {review}
      </p>

      {/* Divider */}
      <hr className="border-dashed border-[#9EDBD0] mb-5" />

      {/* Profile Row */}
      <div className="flex items-center gap-3">
        <div >
            <img src={
user_photoURL} alt=""  className="w-10 h-10 rounded-full "/></div>

        <div>
          <h4 className="font-semibold text-gray-800 text-sm">
            {userName}
          </h4>
          <p className="text-gray-500 text-xs">
            Senior Product Designer
          </p>
        </div>
      </div>
    </div> 
        </div>
    );
};

export default ReviewCard;