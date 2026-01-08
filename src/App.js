import { useState, useEffect } from "react";

function App() {
  const [input, setInput] = useState("");
  const [array, setArray] = useState([]);

  const [steps, setSteps] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [algorithm, setAlgorithm] = useState("bubble");

  const descriptions = {
    bubble: {
      text:
        "Bubble Sort repeatedly compares adjacent elements and swaps them if they are in the wrong order. After each pass, the largest element moves to its final position.",
      time: "O(n²)",
      space: "O(1)"
    },
    insertion: {
      text:
        "Insertion Sort builds the sorted array one element at a time by inserting each element into its correct position.",
      time: "O(n²)",
      space: "O(1)"
    },
    selection: {
      text:
        "Selection Sort repeatedly selects the minimum element from the unsorted part and places it at the beginning.",
      time: "O(n²)",
      space: "O(1)"
    },
    quick: {
      text:
        "Quick Sort selects a pivot element, partitions the array, and recursively sorts subarrays. Each pivot ends in its final position.",
      time: "O(n log n) average, O(n²) worst",
      space: "O(log n)"
    },
    merge: {
      text:
        "Merge Sort divides the array into halves, recursively sorts them, and then merges the sorted halves back together.",
      time: "O(n log n)",
      space: "O(n)"
    }
  };


  /* ---------- GENERATE ---------- */
  function generateArray() {
    const nums = input
      .split(",")
      .map(n => Number(n.trim()))
      .filter(n => !isNaN(n));

    setArray(nums);
    setSteps([]);
    setStepIndex(0);
    setIsPlaying(false);
  }

  /* ================= BUBBLE SORT ================= */
  function recordBubbleSort() {
    const arr = [...array];
    const rec = [];
    let sorted = [];

    rec.push({ array: [...arr], sorted: [] });

    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        rec.push({ array: [...arr], compare: [j, j + 1], sorted: [...sorted] });

        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          rec.push({
            array: [...arr],
            compare: [j, j + 1],
            swap: true,
            sorted: [...sorted]
          });
        }
      }
      sorted.unshift(arr.length - i - 1);
      rec.push({ array: [...arr], sorted: [...sorted] });
    }

    setSteps(rec);
    setArray(rec[0].array);
    setStepIndex(0);
  }

  /* ================= INSERTION SORT ================= */
  function recordInsertionSort() {
    const arr = [...array];
    const rec = [];

    rec.push({ array: [...arr], sorted: [] });

    for (let i = 1; i < arr.length; i++) {
      let key = arr[i];
      let j = i - 1;

      while (j >= 0 && arr[j] > key) {
        rec.push({ array: [...arr], compare: [j, j + 1], sorted: [] });
        arr[j + 1] = arr[j];
        rec.push({ array: [...arr], sorted: [] });
        j--;
      }

      arr[j + 1] = key;
      rec.push({ array: [...arr], sorted: [] });
    }

    rec.push({ array: [...arr], sorted: arr.map((_, i) => i) });

    setSteps(rec);
    setArray(rec[0].array);
    setStepIndex(0);
  }

  /* ================= SELECTION SORT ================= */
  function recordSelectionSort() {
    const arr = [...array];
    const rec = [];
    let sorted = [];

    rec.push({ array: [...arr], sorted: [] });

    for (let i = 0; i < arr.length; i++) {
      let min = i;

      for (let j = i + 1; j < arr.length; j++) {
        rec.push({ array: [...arr], compare: [min, j], sorted: [...sorted] });
        if (arr[j] < arr[min]) min = j;
      }

      if (min !== i) {
        [arr[i], arr[min]] = [arr[min], arr[i]];
        rec.push({
          array: [...arr],
          compare: [i, min],
          swap: true,
          sorted: [...sorted]
        });
      }

      sorted.push(i);
      rec.push({ array: [...arr], sorted: [...sorted] });
    }

    setSteps(rec);
    setArray(rec[0].array);
    setStepIndex(0);
  }

  /* ================= QUICK SORT ================= */
  function recordQuickSort() {
    const arr = [...array];
    const rec = [];
    let sorted = [];

    rec.push({ array: [...arr], sorted: [] });

    function quick(l, r) {
      if (l > r) return;

      if (l === r) {
        sorted.push(l);
        rec.push({ array: [...arr], sorted: [...sorted] });
        return;
      }

      let pivotIndex = r;
      let pivot = arr[pivotIndex];
      let i = l;

      for (let j = l; j < r; j++) {
        rec.push({
          array: [...arr],
          compare: [j, pivotIndex],
          pivot: pivotIndex,
          sorted: [...sorted]
        });

        if (arr[j] < pivot) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          rec.push({
            array: [...arr],
            compare: [i, j],
            swap: true,
            pivot: pivotIndex,
            sorted: [...sorted]
          });
          i++;
        }
      }

      [arr[i], arr[pivotIndex]] = [arr[pivotIndex], arr[i]];
      sorted.push(i);

      rec.push({
        array: [...arr],
        pivot: i,
        sorted: [...sorted]
      });

      quick(l, i - 1);
      quick(i + 1, r);
    }

    quick(0, arr.length - 1);

    setSteps(rec);
    setArray(rec[0].array);
    setStepIndex(0);
  }

  function startRecording() {
    if (algorithm === "bubble") recordBubbleSort();
    if (algorithm === "insertion") recordInsertionSort();
    if (algorithm === "selection") recordSelectionSort();
    if (algorithm === "quick") recordQuickSort();
    if (algorithm === "merge") recordMergeSort();
  }

  /* ================= MERGE SORT ================= */
  function recordMergeSort() {
    const arr = [...array];
    const rec = [];
    let sorted = [];

    rec.push({ array: [...arr], sorted: [] });

    function mergeSort(l, r) {
      if (l >= r) {
        if (l === r) {
          sorted.push(l);
          rec.push({ array: [...arr], sorted: [...sorted] });
        }
        return;
      }

      const mid = Math.floor((l + r) / 2);
      mergeSort(l, mid);
      mergeSort(mid + 1, r);

      const left = arr.slice(l, mid + 1);
      const right = arr.slice(mid + 1, r + 1);

      let i = 0,
        j = 0,
        k = l;

      while (i < left.length && j < right.length) {
        rec.push({
          array: [...arr],
          compare: [k],
          sorted: [...sorted]
        });

        if (left[i] <= right[j]) {
          arr[k] = left[i++];
        } else {
          arr[k] = right[j++];
        }

        rec.push({
          array: [...arr],
          sorted: [...sorted]
        });

        k++;
      }

      while (i < left.length) {
        arr[k++] = left[i++];
        rec.push({ array: [...arr], sorted: [...sorted] });
      }

      while (j < right.length) {
        arr[k++] = right[j++];
        rec.push({ array: [...arr], sorted: [...sorted] });
      }
    }

    mergeSort(0, arr.length - 1);

    rec.push({
      array: [...arr],
      sorted: arr.map((_, i) => i)
    });

    setSteps(rec);
    setArray(rec[0].array);
    setStepIndex(0);
  }


  /* ---------- ANIMATION ---------- */
  useEffect(() => {
    if (!isPlaying || stepIndex >= steps.length - 1) return;

    const t = setTimeout(() => {
      setStepIndex(i => {
        setArray(steps[i + 1].array);
        return i + 1;
      });
    }, 600);

    return () => clearTimeout(t);
  }, [isPlaying, stepIndex, steps]);

  function nextStep() {
    if (stepIndex < steps.length - 1) {
      setStepIndex(i => {
        setArray(steps[i + 1].array);
        return i + 1;
      });
    }
  }

  function prevStep() {
    if (stepIndex > 0) {
      setStepIndex(i => {
        setArray(steps[i - 1].array);
        return i - 1;
      });
    }
  }

  const step = steps[stepIndex];

  const btn = (bg, disabled = false) => ({
    padding: "12px 22px",
    borderRadius: "12px",
    border: "none",
    backgroundColor: disabled ? "#475569" : bg,
    color: "white",
    fontWeight: "600",
    cursor: disabled ? "not-allowed" : "pointer"
  });

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", display: "flex", justifyContent: "center", alignItems: "center", color: "white" }}>
      <div style={{ width: "900px", textAlign: "center" }}>
        <h1 style={{ fontSize: "42px", marginBottom: "24px" }}>
          Sorting Algorithm Visualizer
        </h1>

        {/* INPUT CARD */}
        <div style={{ background: "#1e293b", padding: 24, borderRadius: 20 }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 12 }}>
            <input value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="e.g. 5,3,8,1"
            style={{
              padding: "16px",
              width: "300px",
              fontSize: "16px",
              borderRadius: "16px",
              border: "none"
            }}
          />

          <select
            value={algorithm}
            onChange={e => setAlgorithm(e.target.value)}
            style={{
              padding: "16px",
              fontSize: "16px",
              borderRadius: "16px",
              border: "none"
            }}
          >
              <option value="bubble">Bubble Sort</option>
              <option value="insertion">Insertion Sort</option>
              <option value="selection">Selection Sort</option>
              <option value="quick">Quick Sort</option>
              <option value="merge">Merge Sort</option>
            </select>
          </div>
            <button onClick={generateArray}
            style={{
              ...btn("#2563eb"),
              marginTop: 18,
              padding: "14px 36px",
              fontSize: "16px",
              borderRadius: "16px"
            }}
          >
            Generate
          </button>
        </div>

        {/* DESCRIPTION CARD */}
        <div style={{
            background: "#1e293b",
            padding: 20,
            borderRadius: 20,
            marginTop: 16,
            color: "#cbd5f5",
            lineHeight: "1.6"
          }}
        >
          <p style={{ marginBottom: "8px" }}>
            {descriptions[algorithm].text}
          </p>

          <p style={{ margin: 0 }}>
            <strong>Time Complexity:</strong> {descriptions[algorithm].time}
            <br />
            <strong>Space Complexity:</strong> {descriptions[algorithm].space}
          </p>
        </div>


        {/* BUTTON CARD */}
        <div style={{ background: "#1e293b", padding: 20, borderRadius: 20, marginTop: 16, display: "flex", justifyContent: "center", gap: 14 }}>
          <button onClick={startRecording} style={btn("#0ea5e9")}>Record</button>
          <button onClick={() => setIsPlaying(true)} disabled={isPlaying} style={btn("#22c55e", isPlaying)}>▶ Play</button>
          <button onClick={() => setIsPlaying(false)} style={btn("#eab308")}>⏸ Pause</button>
          <button onClick={prevStep} disabled={stepIndex === 0} style={btn("#64748b", stepIndex === 0)}>◀ Prev</button>
          <button onClick={nextStep} disabled={stepIndex === steps.length - 1} style={btn("#64748b", stepIndex === steps.length - 1)}>Next ▶</button>
        </div>

        {/* VISUAL */}
        <div style={{ display: "flex", justifyContent: "center", marginTop: 30 }}>
          {array.map((v, i) => (
            <div
              key={i}
              style={{
                width: 70,
                height: 70,
                margin: 8,
                borderRadius: 14,
                backgroundColor:
                  step?.sorted?.includes(i) ? "#22c55e" :
                  step?.pivot === i ? "#a855f7" :
                  step?.swap && step?.compare?.includes(i) ? "#ef4444" :
                  step?.compare?.includes(i) ? "#facc15" :
                  "#60a5fa",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                fontWeight: "bold"
              }}
            >
              {v}
            </div>
          ))}
        </div>

        <p style={{ marginTop: 14, color: "#94a3b8" }}>
          Step {stepIndex + 1} / {steps.length || 0}
        </p>
      </div>
    </div>
  );
}

export default App;
