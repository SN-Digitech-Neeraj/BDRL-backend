import React, { useEffect, useState } from "react";
import { APIRequest, ApiUrl } from "../../utils/api";
import { toast } from "react-toastify";

const PlateFormFee = () => {
  const [loading, setLoading] = useState(false);
  const [slabs, setSlabs] = useState([]);

  // Define fixed advance payment levels
  const fixedLevels = [70, 80, 90];

  // Fetch slabs from backend and merge with fixed levels
  const fetchSlabs = () => {
    APIRequest(
      { url: ApiUrl.getPlateFormFee, method: "GET" },
      (res) => {
        // Extract API slabs
        const apiSlabs = Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res?.data?.slabs)
          ? res.data.slabs
          : [];

        // Merge to ensure all fixedLevels appear
        const merged = fixedLevels.map((level) => {
          const found = apiSlabs.find((s) => s.level === level);
          return { level, percentage: found?.percentage ?? 0 };
        });

        setSlabs(merged);
      },
      (err) => {
        console.error("Failed to load slabs", err);
        toast.error("Could not load platform fees");
        // still show defaults
        setSlabs(fixedLevels.map((level) => ({ level, percentage: 0 })));
      }
    );
  };

  // Update one slab (send full array)
  const updateSlab = (index) => {
    setLoading(true);
    const updatedSlabs = [...slabs];

    APIRequest(
      {
        url: ApiUrl.UpdatePlateFormFee,
        method: "PUT",
        body: { slabs: updatedSlabs },
      },
      (res) => {
        toast.success(res?.message || "Updated successfully");
        setLoading(false);
        fetchSlabs();
      },
      (err) => {
        console.error("Update failed", err);
        toast.error(err?.message || "Update failed");
        setLoading(false);
      }
    );
  };

  // Handle commission percentage change
  const onPercentageChange = (idx, value) => {
    setSlabs((prev) =>
      prev.map((slab, i) => (i === idx ? { ...slab, percentage: value } : slab))
    );
  };

  useEffect(fetchSlabs, []);

  return (
    <div className="table-responsive p-3">
      <h3 style={{ margin: "10px" }}>Platform Fee Settings</h3>
      <table className="table table-bordered">
        <thead style={{ backgroundColor: "#4288f1", color: "white" }}>
          <tr>
            <th>#</th>
            <th>Advance Payment (%)</th>
            <th>Commission (%)</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {slabs.map((slab, idx) => (
            <tr key={slab.level}>
              <td>{idx + 1}</td>
              <td>{slab.level}</td>
              <td>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={slab.percentage}
                  onChange={(e) =>
                    onPercentageChange(idx, Number(e.target.value))
                  }
                  style={{ width: "80px", padding: "2px" }}
                />{" "}
                %
              </td>
              <td>
                <button
                  style={{
                    backgroundColor: "#4288f1",
                    color: "white",
                    cursor: "pointer",
                  }}
                  className="btn btn-sm btn-primary"
                  onClick={() => updateSlab(idx)}
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Save"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PlateFormFee;
