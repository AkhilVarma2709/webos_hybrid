import React, { useState } from 'react';

const CalculatorApp: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [prevResult, setPrevResult] = useState<string | null>(null);

  const handleNumber = (num: string) => {
    if (display === '0' || prevResult === display) {
      setDisplay(num);
      setPrevResult(null);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOperator = (op: string) => {
    setExpression(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const handleEqual = () => {
    try {
      const fullExpr = expression + display;
      // eslint-disable-next-line no-eval
      const result = eval(fullExpr.replace('×', '*').replace('÷', '/')).toString();
      setDisplay(result);
      setExpression('');
      setPrevResult(result);
    } catch (e) {
      setDisplay('Error');
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setExpression('');
  };

  const buttons = [
    { label: 'C', type: 'func', action: handleClear },
    { label: '±', type: 'func', action: () => setDisplay((parseFloat(display) * -1).toString()) },
    { label: '%', type: 'func', action: () => setDisplay((parseFloat(display) / 100).toString()) },
    { label: '÷', type: 'op', action: () => handleOperator('/') },
    { label: '7', type: 'num', action: () => handleNumber('7') },
    { label: '8', type: 'num', action: () => handleNumber('8') },
    { label: '9', type: 'num', action: () => handleNumber('9') },
    { label: '×', type: 'op', action: () => handleOperator('*') },
    { label: '4', type: 'num', action: () => handleNumber('4') },
    { label: '5', type: 'num', action: () => handleNumber('5') },
    { label: '6', type: 'num', action: () => handleNumber('6') },
    { label: '-', type: 'op', action: () => handleOperator('-') },
    { label: '1', type: 'num', action: () => handleNumber('1') },
    { label: '2', type: 'num', action: () => handleNumber('2') },
    { label: '3', type: 'num', action: () => handleNumber('3') },
    { label: '+', type: 'op', action: () => handleOperator('+') },
    { label: '0', type: 'num', action: () => handleNumber('0'), wide: true },
    { label: '.', type: 'num', action: () => handleNumber('.') },
    { label: '=', type: 'op', action: handleEqual },
  ];

  return (
    <div className="flex flex-col h-full bg-black text-white">
      <div className="flex-1 flex flex-col justify-end p-4 items-end">
        <div className="text-gray-400 text-lg h-6">{expression}</div>
        <div className="text-5xl font-light tracking-tight">{display}</div>
      </div>
      <div className="grid grid-cols-4 gap-px bg-gray-800 p-px">
        {buttons.map((btn) => (
          <button
            key={btn.label}
            onClick={btn.action}
            className={`${btn.wide ? 'col-span-2' : ''} 
              ${btn.type === 'op' ? 'bg-orange-500 hover:bg-orange-400' : btn.type === 'func' ? 'bg-gray-600 hover:bg-gray-500' : 'bg-gray-800 hover:bg-gray-700'}
              h-16 text-2xl transition-colors`}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CalculatorApp;
