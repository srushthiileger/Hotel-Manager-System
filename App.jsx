// frontend/apiDemo/src/App.jsx

import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000";

function App() {
  // Form data
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    Gender: ""
  });

  // Store hotel list
  const [hotels, setHotels] = useState([]);

  // Search text
  const [search, setSearch] = useState("");

  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Edit mode
  const [editId, setEditId] = useState(null);

  // Loading
  const [loading, setLoading] = useState(false);

  // Error message
  const [error, setError] = useState("");

  // Last updated time
  const [lastUpdated, setLastUpdated] = useState("");

  // Dark mode
  const [dark, setDark] = useState(false);

  // Character counter
  const maxChars = 40;

  // Fetch hotel list
  const fetchHotels = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `${API}/hotel?page=${page}&limit=5&search=${search}`
      );

      const data = await res.json();

      setHotels(data.data);
      setTotalPages(data.totalPages);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Load data
  useEffect(() => {
    fetchHotels();
  }, [page, search]);

  // Handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Save customer
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!form.name || !form.email || !form.Gender) {
      setError("Name, Email and Gender are required.");
      return;
    }

    try {
      const url = editId
        ? `${API}/hotel/${editId}`
        : `${API}/hotel`;

      const method = editId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
        return;
      }

      setForm({
        name: "",
        email: "",
        phone: "",
        Gender: ""
      });

      setEditId(null);

      fetchHotels();
    } catch (err) {
      console.error(err);
    }
  };

  // Delete customer
  const deleteHotel = async (id) => {
    if (!window.confirm("Delete this customer?")) return;

    await fetch(`${API}/hotel/${id}`, {
      method: "DELETE"
    });

    fetchHotels();
  };

  // Edit customer
  const editHotel = (hotel) => {
    setForm({
      name: hotel.name,
      email: hotel.email,
      phone: hotel.phone,
      Gender: hotel.Gender,
    });

    setEditId(hotel.id);
  };

  return (
    <div className={dark ? "app dark" : "app"}>
      <h1>🏨 Hotel Management</h1>

      <button
        className="darkBtn"
        onClick={() => setDark(!dark)}
      >
        {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <form onSubmit={handleSubmit} className="form">

        <input
          type="text"
          name="name"
          placeholder="Customer Name"
          maxLength="40"
          value={form.name}
          onChange={handleChange}
        />

        <small>
          {form.name.length}/{maxChars}
        </small>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />

        <input
          type="text"
          name="Gender"
          placeholder="Gender"
          value={form.Gender}
          onChange={handleChange}
        />

        <button type="submit">
          {editId ? "Update Customer" : "Add Customer"}
        </button>

        {error && <p className="error">{error}</p>}
      </form>

      <hr />

      <h2>Registered Customers</h2>

      <p>Last Updated : {lastUpdated}</p>

      <input
        type="text"
        placeholder="Search by Name or Gender..."
        value={search}
        onChange={(e) => {
          setPage(1);
          setSearch(e.target.value);
        }}
      />

      {loading ? (
        <p>Loading...</p>
      ) : (
        hotels.map((hotel) => (
          <div className="card" key={hotel.id}>

            <div className="avatar">
              {hotel.name
                .split(" ")
                .map((word) => word[0])
                .join("")
                .toUpperCase()}
            </div>

            <div className="details">
              <h3>{hotel.name}</h3>

              <p>{hotel.Gender}</p>

              <p>{hotel.email}</p>

              <p>{hotel.phone}</p>

              <small>
                {new Date(
                  hotel.registered_at
                ).toLocaleString()}
              </small>
            </div>

            <div className="buttons">

              <button
                onClick={() => editHotel(hotel)}
              >
                Edit
              </button>

              <button
                className="delete"
                onClick={() => deleteHotel(hotel.id)}
              >
                Delete
              </button>

            </div>

          </div>
        ))
      )}

      <div className="pagination">

        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>

      </div>
    </div>
  );
}

export default App;