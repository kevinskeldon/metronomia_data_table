import { JSX } from 'react'

interface UserFeedbackProps {
  message: string;
  loading: boolean;
};

export const UserFeedback = ({message, loading=false}: UserFeedbackProps):JSX.Element => {
  return (
    <div className="bg-white flex items-center justify-center gap-4 w-full p-6 rounded-md shadow-sm">
      {loading && <span className="w-6 h-6 border-2 border-[#007366] border-b-transparent rounded-full inline-block box-border animate-spin"></span>}
      <p className="text-sm">{message}</p>
    </div>
  ) 
}