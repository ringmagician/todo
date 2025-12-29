import { useState, useEffect } from "react";

const initialData = [
  {
    section: "Pre-Planning & Foundations",
    items: [
      "Decide wedding month/date",
      "Fix events (Nikkah, Mehndi, Baraat, Walima)",
      "Estimate guest count",
      "Set total budget + contingency",
      "Decide who pays for what",
      "Assign decision-makers"
    ]
  },
  {
    section: "Venues & Vendors",
    items: [
      "Book venues",
      "Finalize catering & menu",
      "Book decor & stage",
      "Hire photographer & videographer",
      "Arrange sound & lighting"
    ]
  },
  {
    section: "Bride & Groom Preparations",
    items: [
      "Bridal dress & fittings",
      "Jewelry selection",
      "Salon booking & trial",
      "Groom outfit & grooming",
      "Skincare & fitness routine"
    ]
  },
  {
    section: "Shopping & Bari Items",
    items: [
      "Bari clothes",
      "Shoes & handbags",
      "Makeup & personal essentials",
      "Bride personal clothing"
    ]
  },
  {
    section: "Home & Room Setup",
    items: [
      "Bedroom furniture",
      "Bedding & decor",
      "Appliances (if agreed)"
    ]
  },
  {
    section: "Invitations & Guest Management",
    items: [
      "Print & digital invitations",
      "Track RSVPs",
      "Seating plan",
      "Guest accommodation"
    ]
  },
  {
    section: "Event-Day Management",
    items: [
      "Share event schedule",
      "Assign coordinators",
      "Prepare emergency kit",
      "Transport arrangements",
      "Vendor payments"
    ]
  },
  {
    section: "Post-Wedding Tasks",
    items: [
      "Plan Walima",
      "Organize gifts & bari",
      "Clear vendor payments",
      "Update records",
      "Send thank-you messages"
    ]
  }
];

export default function WeddingPlannerApp() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("weddingPlanner");
    return saved ? JSON.parse(saved) : initialData.map(section => ({
      ...section,
      items: section.items.map(text => ({
        text,
        status: "pending",
        notes: ""
      }))
    }));
  });

  useEffect(() => {
    localStorage.setItem("weddingPlanner", JSON.stringify(data));
  }, [data]);

  const updateItem = (sIdx, iIdx, field, value) => {
    const updated = [...data];
    updated[sIdx].items[iIdx][field] = value;
    setData(updated);
  };

  const addItem = (sIdx) => {
    const updated = [...data];
    updated[sIdx].items.push({ text: "New Task", status: "pending", notes: "" });
    setData(updated);
  };

  const removeItem = (sIdx, iIdx) => {
    const updated = [...data];
    updated[sIdx].items.splice(iIdx, 1);
    setData(updated);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">💍 Ahtisham & Maha Wedding Planner</h1>

      {data.map((section, sIdx) => (
        <div key={sIdx} className="mb-6 bg-white rounded-2xl shadow p-4">
          <h2 className="text-xl font-semibold mb-3">{section.section}</h2>

          {section.items.map((item, iIdx) => (
            <div key={iIdx} className="border rounded-xl p-3 mb-3">
              <input
                className="w-full font-medium mb-2"
                value={item.text}
                onChange={e => updateItem(sIdx, iIdx, "text", e.target.value)}
              />

              <div className="flex gap-2 mb-2">
                <select
                  value={item.status}
                  onChange={e => updateItem(sIdx, iIdx, "status", e.target.value)}
                  className="border rounded p-1"
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                  <option value="issue">Issue</option>
                </select>

                <button
                  className="text-red-500"
                  onClick={() => removeItem(sIdx, iIdx)}
                >
                  Remove
                </button>
              </div>

              <textarea
                placeholder="Notes..."
                className="w-full border rounded p-2"
                value={item.notes}
                onChange={e => updateItem(sIdx, iIdx, "notes", e.target.value)}
              />
            </div>
          ))}

          <button
            onClick={() => addItem(sIdx)}
            className="text-blue-600"
          >
            + Add Task
          </button>
        </div>
      ))}
    </div>
  );
}
