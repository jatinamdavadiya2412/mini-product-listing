"use client";

import { useEffect, useState } from "react";
import useProductStore from "../store/productStore";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const {
    searchText,
    setSearchText,
    selectedCategory,
    setSelectedCategory,
  } = useProductStore();

  async function getProducts() {
    try {
      const response = await fetch("/api/products");
      const data = await response.json();

      if (!response.ok) {
        throw new Error("Failed to load products");
      }

      setProducts(data);
      setError("");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  function showMessage(text) {
    setMessage(text);

    setTimeout(() => {
      setMessage("");
    }, 3000);
  }

  async function saveProduct() {
    if (
      !name.trim() ||
      !category.trim() ||
      price === "" ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0
    ) {
      alert("Please enter valid details");
      return;
    }

    const isEditing = editId !== null;

    try {
      const response = await fetch("/api/products", {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: editId,
          name,
          category,
          price: Number(price),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setName("");
        setCategory("");
        setPrice("");
        setEditId(null);

        await getProducts();

        showMessage(
          isEditing
            ? "Product updated successfully"
            : "Product added successfully"
        );
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (error) {
      alert(error.message);
    }
  }

  function editProduct(product) {
    setName(product.name);
    setCategory(product.category);
    setPrice(product.price);
    setEditId(product.id);
  }

  async function deleteProduct(id) {
    try {
      const response = await fetch("/api/products", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const data = await response.json();

      if (response.ok) {
        await getProducts();
        showMessage("Product deleted successfully");
      } else {
        alert(data.message || "Delete failed");
      }
    } catch (error) {
      alert(error.message);
    }
  }

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products.filter((product) => {
    const searchMatch = product.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const categoryMatch =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return searchMatch && categoryMatch;
  });

  return (
    <div className="min-h-screen bg-gray-900 p-5 text-white md:p-10">

      <h1 className="mb-6 text-3xl font-bold">
        Product Listing
      </h1>

      {/* SUCCESS MESSAGE */}
      {message && (
        <p className="mb-4 text-green-400">
          {message}
        </p>
      )}

      {/* ADD PRODUCT FORM */}
      <div className="mb-8 rounded-lg border border-gray-600 p-5">

        <h2 className="mb-4 text-xl font-bold">
          {editId !== null ? "Edit Product" : "Add Product"}
        </h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveProduct();
          }}
          className="flex flex-col gap-4 md:flex-row"
        >

          <input
            className="rounded border border-gray-500 bg-gray-800 p-3"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="rounded border border-gray-500 bg-gray-800 p-3"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            className="rounded border border-gray-500 bg-gray-800 p-3"
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <button
            type="submit"
            className="rounded bg-green-600 px-5 py-3 hover:bg-green-700"
          >
            {editId !== null ? "Update Product" : "Add Product"}
          </button>

        </form>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search Product..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="mb-5 w-full rounded border border-gray-500 bg-gray-800 p-3 md:w-1/2"
      />

      {/* CATEGORY FILTER */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="mb-6 block rounded border border-gray-500 bg-gray-800 p-3 text-white"
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat === "All" ? "All Categories" : cat}
          </option>
        ))}
      </select>

      {/* LOADING AND ERROR */}
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="text-red-400">{error}</p>
      ) : filteredProducts.length === 0 ? (
        <p>No products found.</p>
      ) : (

        /* PRODUCT LIST */
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="rounded-lg border border-gray-500 bg-gray-800 p-5"
            >

              <h3 className="mb-2 text-xl font-bold">
                {product.name}
              </h3>

              <p>Category: {product.category}</p>

              <p className="mb-4">
                Price: ₹{product.price}
              </p>

              {/* EDIT BUTTON */}
              <button
                onClick={() => editProduct(product)}
                className="mr-3 rounded bg-blue-600 px-5 py-2 hover:bg-blue-700"
              >
                Edit
              </button>

              {/* DELETE BUTTON */}
              <button
                onClick={() => deleteProduct(product.id)}
                className="rounded bg-red-600 px-5 py-2 hover:bg-red-700"
              >
                Delete
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}