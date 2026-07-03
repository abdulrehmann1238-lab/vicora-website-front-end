'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface InteractiveCalendarProps {
  onDateSelect: (dateStr: string) => void;
  selectedDate: string;
}

export default function InteractiveCalendar({ onDateSelect, selectedDate }: InteractiveCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(8); // September 2026 (index 8)
  
  // Custom mock days for September 2026 (starts on Tuesday)
  const daysInMonth = 30;
  const startOffset = 2; // Sept 1st is Tuesday, so 2 empty cells (Sunday=0, Monday=1, Tuesday=2)
  
  // Simulated booked dates in September 2026
  const bookedDates = [5, 12, 13, 19, 20, 26, 27]; // weekends are mostly booked

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handleDateClick = (day: number) => {
    if (bookedDates.includes(day)) return;
    const dateStr = `2026-09-${day < 10 ? '0' + day : day}`;
    onDateSelect(dateStr);
  };

  return (
    <div className="bg-bg-primary border border-brand-gold/15 p-4 rounded-sm shadow-sm max-w-sm w-full mx-auto">
      {/* Calendar Header */}
      <div className="flex items-center justify-between pb-3 border-b border-brand-gold/10 mb-4">
        <h4 className="font-serif text-sm text-brand-green font-medium tracking-widest uppercase">
          {monthNames[currentMonth]} 2026
        </h4>
        <div className="flex space-x-1">
          <button className="p-1 hover:bg-bg-secondary text-text-light hover:text-brand-green rounded-sm transition-colors cursor-pointer" disabled>
            <ChevronLeft className="w-4 h-4 opacity-40" />
          </button>
          <button className="p-1 hover:bg-bg-secondary text-text-light hover:text-brand-green rounded-sm transition-colors cursor-pointer" disabled>
            <ChevronRight className="w-4 h-4 opacity-40" />
          </button>
        </div>
      </div>

      {/* Weekdays Labels */}
      <div className="grid grid-cols-7 gap-1 text-center text-[9px] uppercase tracking-wider text-text-light font-bold mb-2">
        <span>Su</span>
        <span>Mo</span>
        <span>Tu</span>
        <span>We</span>
        <span>Th</span>
        <span>Fr</span>
        <span>Sa</span>
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Offsets */}
        {Array.from({ length: startOffset }).map((_, idx) => (
          <div key={`offset-${idx}`} className="aspect-square" />
        ))}

        {/* Days */}
        {Array.from({ length: daysInMonth }).map((_, idx) => {
          const day = idx + 1;
          const isBooked = bookedDates.includes(day);
          const dateString = `2026-09-${day < 10 ? '0' + day : day}`;
          const isSelected = selectedDate === dateString;

          return (
            <button
              key={`day-${day}`}
              onClick={() => handleDateClick(day)}
              disabled={isBooked}
              className={`aspect-square text-xs rounded-sm flex items-center justify-center transition-all ${
                isBooked 
                  ? 'bg-bg-secondary/40 text-text-light/35 cursor-not-allowed line-through' 
                  : isSelected
                    ? 'bg-brand-green text-bg-primary font-bold shadow-md'
                    : 'text-text-charcoal hover:bg-brand-gold/15 hover:text-brand-green cursor-pointer'
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Legend details */}
      <div className="flex justify-between items-center border-t border-brand-gold/10 pt-3 mt-4 text-[9px] uppercase tracking-widest text-text-light">
        <div className="flex items-center space-x-1.5">
          <span className="w-2 h-2 rounded-full bg-bg-secondary border border-brand-gold/10" />
          <span>Available</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2 h-2 rounded-full bg-brand-green" />
          <span>Selected</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2 h-2 rounded-full bg-bg-secondary line-through opacity-45" />
          <span>Booked</span>
        </div>
      </div>
    </div>
  );
}
