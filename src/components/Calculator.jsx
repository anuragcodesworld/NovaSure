import React, { useMemo, useState } from 'react';

export default function Calculator({ baseAmount = 0, rate = 0, defaultYears = 5 }) {
  const [years, setYears] = useState(defaultYears);

  const amount = useMemo(() => {
    const r = Number(rate) / 100;
    const p = Number(baseAmount) || 0;
    const y = Number(years) || 0;
    return p * Math.pow(1 + r, y);
  }, [baseAmount, rate, years]);

  return (
    <div className="calculator">
      <label>
        Years:
        <input type="number" value={years} onChange={e => setYears(e.target.value)} min={0} />
      </label>
      <p>Estimated value after {years} years: <strong>{amount.toFixed(2)}</strong></p>
    </div>
  );
}
