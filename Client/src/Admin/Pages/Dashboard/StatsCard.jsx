import React from 'react'

const StatsCard = ({title, value, icon, bgColor,isLoading}) => {

    if (isLoading) {
    return (
      <div className="p-6 rounded-2xl bg-white shadow-sm border border-slate-200 space-y-4">
        <div className="flex items-center justify-between">
          <div className="h-3 w-20 bg-slate-200 rounded animate-pulse" />
          <div className="h-10 w-10 bg-slate-200 rounded-xl animate-pulse" />
        </div>
        <div className="h-8 w-28 bg-slate-200 rounded animate-pulse" />
      </div>
    );
  }
  return (
    <div className={`group p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow duration-200 ${bgColor}`}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">{title}</p>
          <h2 className="text-2xl font-bold text-slate-900">{value}</h2>
        </div>
        <div className="h-12 w-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 text-xl group-hover:bg-indigo-100 transition-colors duration-200">
          {icon}
        </div>
      </div>
    </div>
  )
}

export default StatsCard