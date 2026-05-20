import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col group animate-pulse">
      {/* Image Skeleton */}
      <div className="p-5 bg-gray-100 flex items-center justify-center relative min-h-[220px]">
        <div className="w-24 h-24 bg-gray-200 rounded-full"></div>
      </div>
      
      {/* Content Skeleton */}
      <div className="p-3">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
        
        {/* Rating Skeleton */}
        <div className="flex gap-1 mb-2">
          <div className="w-3 h-3 bg-gray-200 rounded-full"></div>
          <div className="w-3 h-3 bg-gray-200 rounded-full"></div>
          <div className="w-3 h-3 bg-gray-200 rounded-full"></div>
          <div className="w-3 h-3 bg-gray-200 rounded-full"></div>
          <div className="w-3 h-3 bg-gray-200 rounded-full"></div>
        </div>
        
        {/* Price Skeleton */}
        <div className="h-5 bg-gray-200 rounded w-1/4 mb-4"></div>
        
        {/* Button Skeleton */}
        <div className="h-10 bg-gray-200 rounded w-full"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
