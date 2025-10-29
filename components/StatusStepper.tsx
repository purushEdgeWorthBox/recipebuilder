'use client'

import { RecipeStatus } from '../lib/types';
import { Bot, UserCheck, ShieldCheck, PenSquare } from 'lucide-react';

interface StatusStepperProps {
  currentStatus: RecipeStatus;
  onStatusChange: (newStatus: RecipeStatus) => void;
}

const statusSteps: { 
  status: RecipeStatus; 
  label: string; 
  icon: React.ReactNode; 
  color: string;
  bgColor: string;
}[] = [
  { status: 'draft', label: 'Draft', icon: <PenSquare className="h-5 w-5" />, color: 'text-gray-600', bgColor: 'bg-gray-200' },
  { status: 'bot_validated', label: 'Bot Validated', icon: <Bot className="h-5 w-5" />, color: 'text-blue-600', bgColor: 'bg-blue-100' },
  { status: 'taste_tested', label: 'Taste Tested', icon: <UserCheck className="h-5 w-5" />, color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
  { status: 'approved', label: 'Approved', icon: <ShieldCheck className="h-5 w-5" />, color: 'text-green-600', bgColor: 'bg-green-100' },
];

export default function StatusStepper({ currentStatus, onStatusChange }: StatusStepperProps) {
  const currentIndex = statusSteps.findIndex(step => step.status === currentStatus);

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-4">Recipe Status</h2>
      <div className="flex items-center justify-between p-2 rounded-lg bg-gray-100">
        {statusSteps.map((step, index) => {
          const isActive = index <= currentIndex;
          return (
            <button
              key={step.status}
              onClick={() => onStatusChange(step.status)}
              className={`flex-1 flex flex-col items-center justify-center p-2 rounded-md transition-all duration-200 ${isActive ? `${step.bgColor} ${step.color}` : 'text-gray-400 hover:bg-gray-200'}`}>
                {step.icon}
                <span className="text-xs font-semibold mt-1">{step.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
