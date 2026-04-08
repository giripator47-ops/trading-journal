import { useState, useEffect } from "react";

function Journal() {
  const [trades, setTrades] = useState(() => {
    const saved = localStorage.getItem("trades");
    return saved ? JSON.parse(saved) : [];
  });

  const [date, setDate] = useState("");
  const [day, setDay] = useState("");
  const [instrument, setInstrument] = useState("");
  const [entry, setEntry] = useState("");
  const [exit, setExit] = useState("");
  const [qty, setQty] = useState("");

  const [setup, setSetup] = useState("");
  const [psychology, setPsychology] = useState("");
  const [execution, setExecution] = useState("");

  const [confluence, setConfluence] = useState([]);

  useEffect(() => {
    localStorage.setItem("trades", JSON.stringify(trades));
  }, [trades]);

  const handleCheckbox = (value) => {
    if (confluence.includes(value)) {
      setConfluence(confluence.filter((item) => item !== value));
    } else {
      setConfluence([...confluence, value]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const pnl = (exit - entry) * qty;

    const newTrade = {
      date,
      day,
      instrument,
      entry,
      exit,
      qty,
      pnl,
      setup,
      psychology,
      execution,
      confluence,
    };

    setTrades((prev) => [...prev, newTrade]);

    // reset
    setDate("");
    setDay("");
    setInstrument("");
    setEntry("");
    setExit("");
    setQty("");
    setSetup("");
    setPsychology("");
    setExecution("");
    setConfluence([]);
  };

  return (
    <div>
      <h2>Journal</h2>

      <form onSubmit={handleSubmit}>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <br /><br />

        <select value={day} onChange={(e) => setDay(e.target.value)}>
          <option value="">Day</option>
          <option>Monday</option>
          <option>Tuesday</option>
          <option>Wednesday</option>
          <option>Thursday</option>
          <option>Friday</option>
        </select>

        <br /><br />

        <input
          type="text"
          placeholder="Instrument"
          value={instrument}
          onChange={(e) => setInstrument(e.target.value)}
        />

        <br /><br />

        <input type="number" placeholder="Entry" value={entry} onChange={(e) => setEntry(e.target.value)} />
        <br /><br />

        <input type="number" placeholder="Exit" value={exit} onChange={(e) => setExit(e.target.value)} />
        <br /><br />

        <input type="number" placeholder="Qty" value={qty} onChange={(e) => setQty(e.target.value)} />

        <br /><br />

        {/* SETUP */}
        <select value={setup} onChange={(e) => setSetup(e.target.value)}>
          <option value="">Setup</option>
          <option>Breakout</option>
          <option>Pullback</option>
          <option>Reversal</option>
          <option>Trend Continuation</option>
        </select>

        <br /><br />

        {/* 🔥 CONFLUENCE */}
        <div>
          <b>Confluence (Reasons):</b><br />
          {[
            "Price Action",
            "Support/Resistance",
            "Trendline",
            "Moving Average",
            "Volume",
            "RSI/MACD",
            "News",
            "Market Structure"
          ].map((item) => (
            <label key={item} style={{ display: "block" }}>
              <input
                type="checkbox"
                checked={confluence.includes(item)}
                onChange={() => handleCheckbox(item)}
              />
              {item}
            </label>
          ))}
        </div>

        <br />

        {/* EXECUTION */}
        <select value={execution} onChange={(e) => setExecution(e.target.value)}>
          <option value="">Execution</option>
          <option>Followed Plan</option>
          <option>Early Entry</option>
          <option>Late Entry</option>
          <option>No Stop Loss</option>
        </select>

        <br /><br />

        {/* PSYCHOLOGY */}
        <select value={psychology} onChange={(e) => setPsychology(e.target.value)}>
          <option value="">Psychology</option>
          <option>Confident</option>
          <option>Fearful</option>
          <option>FOMO</option>
          <option>Revenge Trading</option>
          <option>Overtrading</option>
          <option>Disciplined</option>
        </select>

        <br /><br />

        <button type="submit">Add Trade</button>
      </form>

      <hr />

      <h3>Trades</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Date</th>
            <th>Day</th>
            <th>Instrument</th>
            <th>P&L</th>
            <th>Setup</th>
            <th>Confluence</th>
            <th>Execution</th>
            <th>Psychology</th>
          </tr>
        </thead>

        <tbody>
          {trades.map((t, i) => (
            <tr key={i}>
              <td>{t.date}</td>
              <td>{t.day}</td>
              <td>{t.instrument}</td>
              <td style={{ color: t.pnl >= 0 ? "green" : "red" }}>
                {t.pnl}
              </td>
              <td>{t.setup}</td>
              <td>{t.confluence?.join(", ")}</td>
              <td>{t.execution}</td>
              <td>{t.psychology}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Journal;