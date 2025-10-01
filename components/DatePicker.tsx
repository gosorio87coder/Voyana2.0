import React, { useState } from 'react';

interface DatePickerProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
  selectableDays?: number[];
  minDaysFromToday?: number;
}

const DatePicker: React.FC<DatePickerProps> = ({ selectedDate, onDateSelect, selectableDays = [0, 1, 2], minDaysFromToday = 0 }) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const minSelectableDate = new Date(today);
  minSelectableDate.setDate(minSelectableDate.getDate() + minDaysFromToday);

  const getInitialMonth = () => {
    const targetMonth = new Date(minSelectableDate);
    targetMonth.setDate(1);
    return targetMonth;
  };
  
  const [currentMonth, setCurrentMonth] = useState(getInitialMonth());

  const limitDate = new Date(2026, 1, 28); // End of Feb 2026

  const daysOfWeek = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  const changeMonth = (amount: number) => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      newMonth.setDate(1); // Avoid issues with different month lengths
      newMonth.setMonth(newMonth.getMonth() + amount);
      
      const firstDayOfMinSelectableMonth = new Date(minSelectableDate.getFullYear(), minSelectableDate.getMonth(), 1);
      if (newMonth < firstDayOfMinSelectableMonth || newMonth > limitDate) {
        return prev;
      }
      return newMonth;
    });
  };

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const renderCalendar = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = getDaysInMonth(year, month);

    const dates = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      dates.push(<div key={`empty-${i}`} className="p-1"></div>);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dayOfWeek = date.getDay();
      const isSelectableDay = selectableDays.includes(dayOfWeek);
      const isPast = date < minSelectableDate;
      const isSelected = selectedDate && date.getTime() === selectedDate.getTime();
      
      let classNames = 'w-9 h-9 flex items-center justify-center rounded-full transition-colors duration-200';

      if (isPast || !isSelectableDay) {
        classNames += ' text-gray-300 cursor-not-allowed line-through';
      } else {
        if (isSelected) {
          classNames += ' bg-[#1856C5] text-white font-bold shadow-lg';
        } else {
          classNames += ' text-gray-700 hover:bg-blue-100 cursor-pointer';
        }
      }

      dates.push(
        <button
          key={day}
          disabled={isPast || !isSelectableDay}
          onClick={() => onDateSelect(date)}
          className={classNames}
          aria-label={`Seleccionar fecha ${date.toDateString()}`}
        >
          {day}
        </button>
      );
    }
    return dates;
  };

  const isPrevDisabled = currentMonth.getFullYear() === minSelectableDate.getFullYear() && currentMonth.getMonth() === minSelectableDate.getMonth();
  const isNextDisabled = currentMonth.getFullYear() === limitDate.getFullYear() && currentMonth.getMonth() === limitDate.getMonth();

  const title = selectableDays.length === 7 ? "Elige tu Fecha de Inicio" : "Elige tu Fecha de Salida";

  return (
    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <div className="flex justify-between items-center mb-4">
        <button onClick={() => changeMonth(-1)} disabled={isPrevDisabled} className="p-1 rounded-full hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Mes anterior">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <div className="font-bold text-lg text-gray-800 capitalize">
          {currentMonth.toLocaleString('es-ES', { month: 'long', year: 'numeric' })}
        </div>
        <button onClick={() => changeMonth(1)} disabled={isNextDisabled} className="p-1 rounded-full hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Mes siguiente">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm text-gray-500 mb-2">
        {daysOfWeek.map(day => <div key={day}>{day}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-y-1 place-items-center">
        {renderCalendar()}
      </div>
      {selectedDate && (
        <div className="mt-4 text-center bg-blue-100 text-blue-800 p-2 rounded-lg text-sm font-medium">
            Fecha seleccionada: <span className="font-semibold block sm:inline">{selectedDate.toLocaleString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      )}
    </div>
  );
};

export default DatePicker;