import { useEffect, useState } from "react";

function Analytics() {
  const [trades, setTrades] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("trades");
    if (saved) {
      setTrades(JSON.parse(saved));
    }
  }, []);

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  const getBestSetupForDay = (day) => {
    const dayTrades = trades.filter((t) => t.day === day);

    const stats = {};
    dayTrades.forEach((t) => {
      if (!stats[t.setup]) stats[t.setup] = 0;
      stats[t.setup] += Number(t.pnl);
    });

    const best = Object.keys(stats).length
      ? Object.keys(stats).reduce((a, b) =>
          stats[a] > stats[b] ? a : b
        )
      : null;

    return best ? { setup: best, profit: stats[best] } : null;
  };

  const getBest = (data) =>
    Object.keys(data).length
      ? Object.keys(data).reduce((a, b) =>
          data[a] > data[b] ? a : b
        )
      : null;

  const getWorst = (data) =>
    Object.keys(data).length
      ? Object.keys(data).reduce((a, b) =>
          data[a] < data[b] ? a : b
        )
      : null;

  const setupStats = {};
  const psychoStats = {};
  const confluenceStats = {};

  trades.forEach((t) => {
    if (!setupStats[t.setup]) setupStats[t.setup] = 0;
    setupStats[t.setup] += Number(t.pnl);

    if (!psychoStats[t.psychology]) psychoStats[t.psychology] = 0;
    psychoStats[t.psychology] += Number(t.pnl);

    if (t.confluence) {
      t.confluence.forEach((c) => {
        if (!confluenceStats[c]) confluenceStats[c] = 0;
        confluenceStats[c] += Number(t.pnl);
      });
    }
  });

  const bestSetup = getBest(setupStats);
  const worstSetup = getWorst(setupStats);

  const bestPsychology = getBest(psychoStats);
  const worstPsychology = getWorst(psychoStats);

  const bestConfluence = getBest(confluenceStats);
  const worstConfluence = getWorst(confluenceStats);

  // 🔥 DISCIPLINE SCORE
  let score = 0;

  trades.forEach((t) => {
    if (t.execution === "Followed Plan") score += 2;
    if (t.psychology === "Disciplined") score += 2;

    if (t.psychology === "FOMO") score -= 2;
    if (t.psychology === "Revenge Trading") score -= 3;
    if (t.execution === "No Stop Loss") score -= 3;
  });

  // 🔥 WARNING
  let warning = "";
  if (worstPsychology && worstSetup) {
    warning = `Avoid trading when you are in "${worstPsychology}" mindset or using "${worstSetup}" setup`;
  }

  return (
    <div>
      {/* WARNING */}
      {warning && (
        <div style={{ border: "2px solid red", padding: "10px", marginBottom: "20px" }}>
          <h3 style={{ color: "red" }}>⚠ Trading Warning</h3>
          <p>{warning}</p>
        </div>
      )}

      <h2>Analytics Dashboard</h2>

      {/* 🔥 DISCIPLINE SCORE */}
      <div style={{ border: "2px solid blue", padding: "10px", marginBottom: "20px" }}>
        <h3>Discipline Score</h3>
        <p>{score}</p>
      </div>

      {/* DAY BOXES */}
      <h3>Best Strategy by Day</h3>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {days.map((day) => {
          const result = getBestSetupForDay(day);

          return (
            <div key={day} style={{ border: "1px solid black", padding: "10px", width: "150px" }}>
              <h4>{day}</h4>

              {result ? (
                <>
                  <p><b>{result.setup}</b></p>
                  <p style={{ color: result.profit >= 0 ? "green" : "red" }}>
                    {result.profit}
                  </p>
                </>
              ) : (
                <p>No Data</p>
              )}
            </div>
          );
        })}
      </div>

      <hr />

      {/* WHAT WORKS */}
      <h3>What Works</h3>

      <p><b>Best Setup:</b> {bestSetup || "No Data"}</p>
      <p><b>Best Confluence:</b> {bestConfluence || "No Data"}</p>
      <p><b>Best Psychology:</b> {bestPsychology || "No Data"}</p>

      <hr />

      {/* WHAT TO AVOID */}
      <h3 style={{ color: "red" }}>What to Avoid</h3>

      <p><b>Worst Setup:</b> {worstSetup || "No Data"}</p>
      <p><b>Worst Confluence:</b> {worstConfluence || "No Data"}</p>
      <p><b>Worst Psychology:</b> {worstPsychology || "No Data"}</p>
    </div>
  );
}

export default Analytics;