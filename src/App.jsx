import React, { useState, useEffect } from "react";

const GRID_SIZE = 10;

const initialCabs = [
  { id: 1, x: 2, y: 3, available: true },
  { id: 2, x: 5, y: 1, available: true },
  { id: 3, x: 1, y: 7, available: true },
  { id: 4, x: 6, y: 6, available: true },
];

function App() {
  const [cabs, setCabs] = useState(initialCabs);
  const [user, setUser] = useState({ x: "", y: ""});
  const [movingCabId, setMovingCabId] = useState(null);
  const [newCab, setNewCab] = useState({ x: "", y: "" });

  // Distance
  const distance = (x1, y1, x2, y2) =>
    Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

  // AUTO ASSIGN (Greedy)
  const assignCab = () => {
    let minDist = Infinity;
    let selected = null;

    cabs.forEach((cab) => {
      if (cab.available) {
        const d = distance(user.x, user.y, cab.x, cab.y);
        if (d < minDist) {
          minDist = d;
          selected = cab;
        }
      }
    });

    if (!selected) {
      alert("❌ No cabs available!");
      return;
    }

    alert(`✅ Cab ${selected.id} assigned (Distance: ${minDist.toFixed(2)})`);

    setMovingCabId(selected.id);

    setCabs((prev) =>
      prev.map((c) =>
        c.id === selected.id ? { ...c, available: false } : c
      )
    );
  };

  // Movement simulation
  useEffect(() => {
    if (movingCabId === null) return;

    const interval = setInterval(() => {
      setCabs((prevCabs) =>
        prevCabs.map((cab) => {
          if (cab.id !== movingCabId) return cab;

          let newX = cab.x;
          let newY = cab.y;

          if (cab.x < user.x) newX++;
          else if (cab.x > user.x) newX--;

          if (cab.y < user.y) newY++;
          else if (cab.y > user.y) newY--;

          if (newX === user.x && newY === user.y) {
            setMovingCabId(null);
            alert(`🚕 Cab ${cab.id} reached user!`);
            return { ...cab, x: newX, y: newY, available: true };
          }

          return { ...cab, x: newX, y: newY };
        })
      );
    }, 500);

    return () => clearInterval(interval);
  }, [movingCabId, user]);

  // Add new cab dynamically
  const addCab = () => {
    if (newCab.x === "" || newCab.y === "") {
      alert("Enter valid coordinates!");
      return;
    }
    const id = cabs.length + 1;
    setCabs([...cabs, { id, x: Number(newCab.x), y: Number(newCab.y), available: true }]);
    setNewCab({ x: "", y: "" });
  };

  // Grid UI
  const renderGrid = () => {
    let cells = [];

    for (let y = GRID_SIZE - 1; y >= 0; y--) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const cabHere = cabs.find((c) => c.x === x && c.y === y);
        const isUser = user.x === x && user.y === y;

        let content = "";
        if (isUser) content = "📍";
        else if (cabHere) content = cabHere.available ? "🚖" : "🚗";

        cells.push(
          <div
            key={`${x}-${y}`}
            style={{
              width: "100%",
              aspectRatio: "1 / 1",
              border: "1px solid #dad3d3",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.5rem",
            }}
          >
            {content}
          </div>
        );
      }
    }

    return cells;
  };

  return (
    <div
      style={{
        padding: 20,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        maxWidth: "90%",
        margin: "auto",
      }}
    >
      <h2>🚖 Auto Cab Allocation</h2>

      <div style={{ marginBottom: 20, textAlign: "center" }}>
        <div>
          X:
          <input
            type="number"
            value={user.x}
            onChange={(e) =>
              setUser({ ...user, x: Number(e.target.value) })
            }
          />
        </div>
        <div>
          Y:
          <input
            type="number"
            value={user.y}
            onChange={(e) =>
              setUser({ ...user, y: Number(e.target.value) })
            }
          />
        </div>
        <button onClick={assignCab} style={{ marginTop: 10 }}>
          Book Cab
        </button>
      </div>

      <div style={{ marginBottom: 20, textAlign: "center" }}>
        <h3>Add New Cab</h3>
        <input
          type="number"
          placeholder="X"
          value={newCab.x}
          onChange={(e) => setNewCab({ ...newCab, x: e.target.value })}
        />
        <br />
        <input
          type="number"
          placeholder="Y"
          value={newCab.y}
          onChange={(e) => setNewCab({ ...newCab, y: e.target.value })}
        />
        <br />
        <button onClick={addCab}>➕ Add Cab</button>
      </div>

      <p>👉 System automatically selects the nearest cab</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(20px, 40px))`,
          gap: 2,
          width: "100%",
          maxWidth: 500,
        }}
      >
        {renderGrid()}
      </div>
    </div>
  );
}

export default App;