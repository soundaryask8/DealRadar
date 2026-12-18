
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { apiRequest } from "../api";

const emptyForm = {
    brand: "",
    title: "",
    category: "Fashion",
    discount: "",
    sourceUrl: "",
    platform: "Manual",
    description: "",
    expiryDate: ""
};

function AdminDashboard() {
    const { user } = useAuth();

    const [offers, setOffers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [activeTab, setActiveTab] = useState("overview");
    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");

    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);

    async function fetchOffers() {
        try {
            setLoading(true);
            setError("");

            const data = await apiRequest("/offers", user);

            setOffers(data);
        } catch (err) {
            setError(err.message || "Failed to load offers.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (user) {
            fetchOffers();
        }
    }, [user]);

    const filteredOffers = useMemo(() => {
        return offers.filter((offer) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                (offer.brand || "").toLowerCase().includes(searchText) ||
                (offer.title || "").toLowerCase().includes(searchText);

            const matchesCategory =
                categoryFilter === "All" ||
                offer.category === categoryFilter;

            return matchesSearch && matchesCategory;
        });
    }, [offers, search, categoryFilter]);

    const fashionCount = offers.filter(
        (offer) => offer.category === "Fashion"
    ).length;

    const beautyCount = offers.filter(
        (offer) => offer.category === "Beauty"
    ).length;

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    function resetForm() {
        setForm(emptyForm);
        setEditingId(null);
    }

    function startEditing(offer) {
        setEditingId(offer.id);

        setForm({
            brand: offer.brand || "",
            title: offer.title || "",
            category: offer.category || "Fashion",
            discount: offer.discount == null ? "" : String(offer.discount),
            sourceUrl: offer.sourceUrl || "",
            platform: offer.platform || "Manual",
            description: offer.description || "",
            expiryDate: offer.expiryDate || ""
        });

        setActiveTab("form");
        setError("");
        setSuccess("");
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setSuccess("");

        try {
            setSaving(true);

            if (editingId) {
                // The existing backend update validator allows
                // only these fields to be edited.
                const updates = {
                    title: form.title.trim(),
                    discount: form.discount.trim(),
                    category: form.category,
                    sourceUrl: form.sourceUrl.trim(),
                    expiryDate: form.expiryDate.trim(),
                    description: form.description.trim() || " "
                };

                await apiRequest(
                    `/offers/${encodeURIComponent(editingId)}`,
                    user,
                    {
                        method: "PATCH",
                        body: JSON.stringify(updates)
                    }
                );

                setSuccess("Offer updated successfully!");
            } else {
                const newOffer = {
                    brand: form.brand.trim(),
                    title: form.title.trim(),
                    category: form.category,
                    discount: form.discount.trim(),
                    sourceUrl: form.sourceUrl.trim(),
                    platform: form.platform.trim() || "Manual",
                    description: form.description.trim(),
                    expiryDate: form.expiryDate.trim()
                };

                await apiRequest("/offers", user, {
                    method: "POST",
                    body: JSON.stringify(newOffer)
                });

                setSuccess("New offer added successfully!");
            }

            resetForm();
            await fetchOffers();
            setActiveTab("offers");

        } catch (err) {
            setError(err.message || "Could not save the offer.");
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete(id) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this offer?"
        );

        if (!confirmed) return;

        setError("");
        setSuccess("");

        try {
            await apiRequest(
                `/offers/${encodeURIComponent(id)}`,
                user,
                {
                    method: "DELETE"
                }
            );

            setOffers((previous) =>
                previous.filter((offer) => offer.id !== id)
            );

            setSuccess("Offer deleted successfully!");

        } catch (err) {
            setError(err.message || "Could not delete the offer.");
        }
    }

    function openAddForm() {
        resetForm();
        setError("");
        setSuccess("");
        setActiveTab("form");
    }

    return (
        <div className="admin-layout">

            <aside className="admin-sidebar">
                <div className="admin-logo">
                    DealRadar<span>.</span>
                    <small>ADMIN PANEL</small>
                </div>

                <nav className="admin-navigation">
                    <button
                        className={activeTab === "overview" ? "active" : ""}
                        onClick={() => setActiveTab("overview")}
                    >
                        <span>▦</span> Overview
                    </button>

                    <button
                        className={activeTab === "offers" ? "active" : ""}
                        onClick={() => setActiveTab("offers")}
                    >
                        <span>◇</span> All Offers
                    </button>

                    <button
                        className={activeTab === "form" && !editingId ? "active" : ""}
                        onClick={openAddForm}
                    >
                        <span>＋</span> Add New Offer
                    </button>
                </nav>

                <a className="admin-back-link" href="/">
                    ← Back to Website
                </a>
            </aside>

            <main className="admin-main">

                <header className="admin-topbar">
                    <div>
                        <p>DEALRADAR / ADMIN</p>
                        <h1>
                            {activeTab === "overview"
                                ? "Dashboard Overview"
                                : activeTab === "offers"
                                    ? "Manage Offers"
                                    : editingId
                                        ? "Edit Offer"
                                        : "Add New Offer"}
                        </h1>
                    </div>

                    <div className="admin-user">
                        <span>✦</span>
                        <div>
                            <strong>Administrator</strong>
                            <small>{user?.email}</small>
                        </div>
                    </div>
                </header>

                {error && (
                    <div className="admin-message admin-error">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="admin-message admin-success">
                        {success}
                    </div>
                )}

                {activeTab === "overview" && (
                    <section className="admin-content">

                        <div className="admin-welcome">
                            <div>
                                <p>WELCOME BACK!</p>
                                <h2>Manage your deals beautifully.</h2>
                                <span>
                                    Here's what's happening with DealRadar.
                                </span>
                            </div>

                            <button onClick={openAddForm}>
                                + Add New Offer
                            </button>
                        </div>

                        <div className="admin-stats">
                            <div className="admin-stat-card">
                                <span>Total Offers</span>
                                <strong>{loading ? "..." : offers.length}</strong>
                                <small>Offers in your database</small>
                            </div>

                            <div className="admin-stat-card">
                                <span>Fashion Offers</span>
                                <strong>{loading ? "..." : fashionCount}</strong>
                                <small>Fashion category</small>
                            </div>

                            <div className="admin-stat-card">
                                <span>Beauty Offers</span>
                                <strong>{loading ? "..." : beautyCount}</strong>
                                <small>Beauty category</small>
                            </div>
                        </div>

                        <div className="admin-panel">
                            <div className="admin-panel-heading">
                                <div>
                                    <h2>Recently Added Offers</h2>
                                    <p>Your latest offers from Firestore</p>
                                </div>

                                <button
                                    className="admin-text-button"
                                    onClick={() => setActiveTab("offers")}
                                >
                                    View All →
                                </button>
                            </div>

                            {loading ? (
                                <p className="admin-empty">Loading offers...</p>
                            ) : offers.length === 0 ? (
                                <p className="admin-empty">No offers found.</p>
                            ) : (
                                <div className="admin-table-wrapper">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>Brand</th>
                                                <th>Offer</th>
                                                <th>Category</th>
                                                <th>Source</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {offers.slice(0, 5).map((offer) => (
                                                <tr key={offer.id}>
                                                    <td>{offer.brand}</td>
                                                    <td>{offer.title}</td>
                                                    <td>
                                                        <span className="admin-category">
                                                            {offer.category}
                                                        </span>
                                                    </td>
                                                    <td>{offer.platform || "—"}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {activeTab === "offers" && (
                    <section className="admin-content">

                        <div className="admin-panel">
                            <div className="admin-panel-heading">
                                <div>
                                    <h2>All Offers</h2>
                                    <p>View, edit and delete your offers.</p>
                                </div>

                                <button onClick={openAddForm}>
                                    + Add Offer
                                </button>
                            </div>

                            <div className="admin-filters">
                                <input
                                    type="text"
                                    placeholder="Search by brand or title..."
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                />

                                <select
                                    value={categoryFilter}
                                    onChange={(event) =>
                                        setCategoryFilter(event.target.value)
                                    }
                                >
                                    <option value="All">All Categories</option>
                                    <option value="Fashion">Fashion</option>
                                    <option value="Beauty">Beauty</option>
                                </select>
                            </div>

                            {loading ? (
                                <p className="admin-empty">Loading offers...</p>
                            ) : filteredOffers.length === 0 ? (
                                <p className="admin-empty">No matching offers found.</p>
                            ) : (
                                <div className="admin-table-wrapper">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>Brand</th>
                                                <th>Offer Title</th>
                                                <th>Category</th>
                                                <th>Discount</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {filteredOffers.map((offer) => (
                                                <tr key={offer.id}>
                                                    <td>{offer.brand}</td>
                                                    <td>{offer.title}</td>
                                                    <td>
                                                        <span className="admin-category">
                                                            {offer.category}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        {offer.discount == null || offer.discount === ""
                                                            ? "—"
                                                            : `${offer.discount}${String(offer.discount).includes("%") ? "" : "%"}`}
                                                    </td>
                                                    <td>
                                                        <div className="admin-actions">
                                                            <button
                                                                className="admin-edit-button"
                                                                onClick={() => startEditing(offer)}
                                                            >
                                                                Edit
                                                            </button>

                                                            <button
                                                                className="admin-delete-button"
                                                                onClick={() => handleDelete(offer.id)}
                                                            >
                                                                Delete
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {activeTab === "form" && (
                    <section className="admin-content">
                        <div className="admin-panel admin-form-panel">

                            <div className="admin-panel-heading">
                                <div>
                                    <h2>
                                        {editingId ? "Update Offer" : "Create an Offer"}
                                    </h2>
                                    <p>
                                        {editingId
                                            ? "Change the details of this offer."
                                            : "Add a new offer to DealRadar."}
                                    </p>
                                </div>

                                <button
                                    className="admin-cancel-button"
                                    onClick={() => {
                                        resetForm();
                                        setActiveTab("offers");
                                    }}
                                >
                                    Cancel
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="admin-form">

                                {!editingId && (
                                    <label>
                                        Brand Name *
                                        <input
                                            name="brand"
                                            value={form.brand}
                                            onChange={handleChange}
                                            placeholder="e.g. Myntra"
                                            required
                                        />
                                    </label>
                                )}

                                <label>
                                    Offer Title *
                                    <input
                                        name="title"
                                        value={form.title}
                                        onChange={handleChange}
                                        placeholder="Enter offer title"
                                        required
                                    />
                                </label>

                                <div className="admin-form-row">
                                    <label>
                                        Category *
                                        <select
                                            name="category"
                                            value={form.category}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="Fashion">Fashion</option>
                                            <option value="Beauty">Beauty</option>
                                        </select>
                                    </label>

                                    <label>
                                        Discount *
                                        <input
                                            name="discount"
                                            value={form.discount}
                                            onChange={handleChange}
                                            placeholder="e.g. 20% or ₹500"
                                            required
                                        />
                                    </label>
                                </div>

                                <label>
                                    Merchant / Tracking URL *
                                    <input
                                        type="url"
                                        name="sourceUrl"
                                        value={form.sourceUrl}
                                        onChange={handleChange}
                                        placeholder="https://example.com/offer"
                                        required
                                    />
                                </label>

                                {!editingId && (
                                    <label>
                                        Platform
                                        <input
                                            name="platform"
                                            value={form.platform}
                                            onChange={handleChange}
                                            placeholder="e.g. Manual"
                                        />
                                    </label>
                                )}

                                <label>
                                    Description
                                    <textarea
                                        name="description"
                                        value={form.description}
                                        onChange={handleChange}
                                        placeholder="Describe the offer..."
                                        rows="4"
                                    />
                                </label>

                                <label>
                                    Expiry Date
                                    <input
                                        type="date"
                                        name="expiryDate"
                                        value={form.expiryDate}
                                        onChange={handleChange}
                                    />
                                </label>

                                <div className="admin-form-actions">
                                    <button type="submit" disabled={saving}>
                                        {saving
                                            ? "Saving..."
                                            : editingId
                                                ? "Save Changes"
                                                : "Create Offer"}
                                    </button>

                                    <button
                                        type="button"
                                        className="admin-cancel-button"
                                        onClick={() => {
                                            resetForm();
                                            setActiveTab("offers");
                                        }}
                                    >
                                        Cancel
                                    </button>
                                </div>

                            </form>
                        </div>
                    </section>
                )}

            </main>
        </div>
    );
}

export default AdminDashboard;
