import React, { useCallback, useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api/users";
const LOCAL_USERS_KEY = "pulseworks-users";
const EMPTY_FORM = { fullName: "", email: "", age: "" };

function getUserId(user) {
  return user.id ?? user._id;
}

function getLocalUsers() {
  const storedUsers = window.localStorage.getItem(LOCAL_USERS_KEY);
  return storedUsers ? JSON.parse(storedUsers) : [];
}

function saveLocalUsers(users) {
  window.localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

function isNetworkError(error) {
  return error instanceof TypeError;
}

function getErrorMessage(error, fallback) {
  return error instanceof Error ? error.message : fallback;
}

async function readResponse(response) {
  if (!response.ok) {
    const body = await response.text();
    throw new Error(body || `Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

function App() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingUserId, setDeletingUserId] = useState(null);
  const [isLocalMode, setIsLocalMode] = useState(false);
  const [error, setError] = useState("");

  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL);
      const data = await readResponse(response);
      const userList = Array.isArray(data) ? data : data?.users;

      if (!Array.isArray(userList)) {
        throw new Error("The users response was not a list.");
      }

      setUsers(userList);
      setIsLocalMode(false);
    } catch (loadError) {
      if (isNetworkError(loadError)) {
        try {
          setUsers(getLocalUsers());
          setIsLocalMode(true);
          setError("");
        } catch (storageError) {
          setError(getErrorMessage(storageError, "Unable to load saved users."));
        }
      } else {
        setError(getErrorMessage(loadError, "Unable to load users."));
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    const newUser = {
      id: crypto.randomUUID(),
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      age: Number(formData.age),
      role: "student",
    };

    try {
      if (isLocalMode) {
        const localUsers = getLocalUsers();
        const updatedUsers = [newUser, ...localUsers];
        saveLocalUsers(updatedUsers);
        setUsers(updatedUsers);
      } else {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: newUser.fullName,
            email: newUser.email,
            age: newUser.age,
            role: newUser.role,
          }),
        });

        await readResponse(response);
        await loadUsers();
      }
      setFormData(EMPTY_FORM);
    } catch (submitError) {
      if (isNetworkError(submitError)) {
        try {
          const localUsers = getLocalUsers();
          const updatedUsers = [newUser, ...localUsers];
          saveLocalUsers(updatedUsers);
          setUsers(updatedUsers);
          setIsLocalMode(true);
          setFormData(EMPTY_FORM);
        } catch (storageError) {
          setError(getErrorMessage(storageError, "Unable to save the user."));
        }
      } else {
        setError(getErrorMessage(submitError, "Unable to create the user."));
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete(user) {
    const userId = getUserId(user);

    if (userId === undefined || userId === null) {
      setError("This user cannot be deleted because its ID is missing.");
      return;
    }

    setDeletingUserId(userId);
    setError("");

    try {
      if (isLocalMode) {
        const updatedUsers = getLocalUsers().filter(
          (currentUser) => getUserId(currentUser) !== userId,
        );
        saveLocalUsers(updatedUsers);
        setUsers(updatedUsers);
      } else {
        const response = await fetch(
          `${API_URL}/${encodeURIComponent(userId)}`,
          { method: "DELETE" },
        );

        await readResponse(response);
        setUsers((currentUsers) =>
          currentUsers.filter((currentUser) => getUserId(currentUser) !== userId),
        );
      }
    } catch (deleteError) {
      if (isNetworkError(deleteError)) {
        try {
          const updatedUsers = getLocalUsers().filter(
            (currentUser) => getUserId(currentUser) !== userId,
          );
          saveLocalUsers(updatedUsers);
          setUsers(updatedUsers);
          setIsLocalMode(true);
        } catch (storageError) {
          setError(getErrorMessage(storageError, "Unable to delete the user."));
        }
      } else {
        setError(getErrorMessage(deleteError, "Unable to delete the user."));
      }
    } finally {
      setDeletingUserId(null);
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Pulseworks home">
          <span className="brand-mark" aria-hidden="true">
            P
          </span>
          <span>pulseworks</span>
        </a>
        <span className="topbar-label">USER MANAGEMENT</span>
      </header>

      <section className="page-heading" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">WORKSPACE / USERS</p>
          <h1 id="page-title">User management</h1>
          <p className="page-description">
            Create and manage the people in your learning community.
          </p>
        </div>
        <div className="user-count" aria-live="polite">
          <span className="count-number">{users.length}</span>
          <span>{users.length === 1 ? "user" : "users"}</span>
        </div>
      </section>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button
            className="error-dismiss"
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            ×
          </button>
        </div>
      )}

      <div className="content-grid">
        <section className="panel create-panel" aria-labelledby="create-title">
          <div className="panel-heading">
            <div className="heading-icon" aria-hidden="true">
              +
            </div>
            <div>
              <h2 id="create-title">Add new user</h2>
              <p>Enter the details to create a student account.</p>
            </div>
          </div>

          <form className="user-form" onSubmit={handleSubmit}>
            <label className="field">
              <span>Full name</span>
              <input
                autoComplete="name"
                name="fullName"
                onChange={handleChange}
                placeholder="Enter your name"
                required
                type="text"
                value={formData.fullName}
              />
            </label>

            <label className="field">
              <span>Email address</span>
              <input
                autoComplete="email"
                name="email"
                onChange={handleChange}
                placeholder="Enter your email"
                required
                type="email"
                value={formData.email}
              />
            </label>

            <label className="field">
              <span>Age</span>
              <input
                name="age"
                onChange={handleChange}
                placeholder="Enter age"
                required
                type="number"
                min="1"
                max="120"
                value={formData.age}
              />
            </label>

            <div className="field">
              <span>Role</span>
              <div className="role-value">
                <span className="role-dot" aria-hidden="true" />
                Student
                <span className="role-fixed">FIXED</span>
              </div>
            </div>

            <button className="submit-button" disabled={isSubmitting} type="submit">
              {isSubmitting ? (
                <>
                  <span className="button-spinner" aria-hidden="true" />
                  Creating user...
                </>
              ) : (
                <>
                  Create user <span aria-hidden="true">→</span>
                </>
              )}
            </button>
          </form>
          <p className="form-note">
            <span aria-hidden="true">⌑</span> All fields are required
          </p>
        </section>

        <section className="panel users-panel" aria-labelledby="users-title">
          <div className="users-panel-heading">
            <div>
              <h2 id="users-title">All users</h2>
              <p>Your student directory</p>
            </div>
            <button
              className="refresh-button"
              onClick={loadUsers}
              disabled={isLoading}
              type="button"
              aria-label="Refresh users"
              title="Refresh users"
            >
              <span className={isLoading ? "refresh-icon spinning" : "refresh-icon"}>
                ↻
              </span>
            </button>
          </div>

          {isLoading ? (
            <div className="list-state" role="status">
              <span className="large-spinner" aria-hidden="true" />
              <span>Loading users...</span>
            </div>
          ) : users.length === 0 ? (
            <div className="list-state empty-state">
              <div className="empty-icon" aria-hidden="true">
                ◌
              </div>
              <strong>No users yet</strong>
              <span>Add your first student using the form.</span>
            </div>
          ) : (
            <ul className="user-list">
              {users.map((user, index) => {
                const userId = getUserId(user);
                const name = user.fullName ?? user.name ?? "Unnamed user";
                const initials = name
                  .split(/\s+/)
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((part) => part[0])
                  .join("")
                  .toUpperCase();

                return (
                  <li
                    className="user-row"
                    key={userId ?? `${user.email ?? name}-${index}`}
                  >
                    <div className={`avatar avatar-${index % 5}`} aria-hidden="true">
                      {initials}
                    </div>
                    <div className="user-info">
                      <strong>{name}</strong>
                      <span>{user.email ?? "No email provided"}</span>
                    </div>
                    <div className="user-meta">
                      <span className="student-badge">
                        {user.role || "student"}
                      </span>
                      {user.age !== undefined && user.age !== null && (
                        <span className="user-age">{user.age} yrs</span>
                      )}
                    </div>
                    <button
                      className="delete-button"
                      disabled={deletingUserId === userId}
                      onClick={() => handleDelete(user)}
                      type="button"
                      aria-label={`Delete ${name}`}
                      title="Delete user"
                    >
                      {deletingUserId === userId ? (
                        <span className="small-spinner" aria-hidden="true" />
                      ) : (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M3.75 5.5h12.5M8 5.5V3.75h4V5.5m2.5 0-.65 10.1a1.5 1.5 0 0 1-1.5 1.4h-4.7a1.5 1.5 0 0 1-1.5-1.4L5.5 5.5m2.75 3v5m3.5-5v5"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="list-footer">
            <span>
              {isLoading
                ? " "
                : `Showing ${users.length} ${users.length === 1 ? "user" : "users"}`}
            </span>
            <span className="status-indicator">
              <span aria-hidden="true" />
              {isLocalMode ? "SAVED IN THIS BROWSER" : "LIVE DIRECTORY"}
            </span>
          </div>
        </section>
      </div>

      <footer className="page-footer">
        <span>Pulseworks User Management</span>
        <span>Built for better learning</span>
      </footer>
    </main>
  );
}

export default App;
