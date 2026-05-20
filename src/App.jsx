import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const limit = 8;

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("https://dummyjson.com/products?limit=100");

      if (!res.ok) throw new Error("Błąd API");

      const data = await res.json();
      setProducts(data.products);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  let filtered = products
    .filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) =>
      category ? p.category === category : true
    );

  if (sort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  }
  if (sort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  }
  if (sort === "name") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  const start = (page - 1) * limit;
  const paginated = filtered.slice(start, start + limit);
  const pages = Math.ceil(filtered.length / limit);

  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Sklep React API</h1>

      {/* SEARCH */}
      <input
        placeholder="Szukaj produktu..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />

      {/* CATEGORY */}
      <select
        value={category}
        onChange={(e) => {
          setCategory(e.target.value);
          setPage(1);
        }}
        style={{ padding: "8px", marginRight: "10px" }}
      >
        <option value="">Wszystkie kategorie</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      {/* SORT */}
      <select
        onChange={(e) => setSort(e.target.value)}
        style={{ padding: "8px" }}
      >
        <option value="">Sortowanie</option>
        <option value="price-asc">Cena rosnąco</option>
        <option value="price-desc">Cena malejąco</option>
        <option value="name">Nazwa A-Z</option>
      </select>

      {/* LOADING */}
      {loading && <p>Ładowanie...</p>}

      {/* ERROR */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* PRODUCTS */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        {!loading &&
          !error &&
          paginated.map((p) => (
            <div
              key={p.id}
              style={{
                width: "200px",
                border: "1px solid #ddd",
                padding: "10px",
                borderRadius: "10px",
              }}
            >
              <img
                src={p.thumbnail}
                style={{ width: "100%" }}
              />
              <h4>{p.title}</h4>
              <p><b>{p.price}$</b></p>
              <p style={{ fontSize: "12px", color: "gray" }}>
                {p.category}
              </p>
            </div>
          ))}
      </div>

      {/* PAGINATION */}
      <div style={{ marginTop: "20px" }}>
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          {page} / {pages}
        </span>

        <button
          disabled={page === pages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;