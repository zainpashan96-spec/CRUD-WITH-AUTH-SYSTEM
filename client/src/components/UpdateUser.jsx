import { useEffect, useState } from "react";
import { X } from "lucide-react";
import axios from "axios";

const UpdateUser = ({ setUpdateUserShow, userId, fetchData }) => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    role: "",
    status: "",
  });

  const handleInputChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setUser((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const getSpecificUser = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      const res = await axios.get(`http://localhost:8000/api/user/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUser(res.data);
    } catch (error) {
      if (error.response.status === 401) {
        const res = await axios.post(
          "http://localhost:8000/api/auth/refresh-token",
          {},
          { withCredentials: true },
        );

        const token = res.data.token;

        localStorage.setItem("accessToken", token);

        return await axios.get(`http://localhost:8000/api/user/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }
    }
  };

  useEffect(() => {
    getSpecificUser();
  }, [userId]);

  const updateUserFunc = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      await axios.put(`http://localhost:8000/api/update/user/${userId}`, user, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      if (error.response.status === 401) {
        const res = await axios.post(
          "http://localhost:8000/api/auth/refresh-token",
          {},
          { withCredentials: true },
        );

        const token = res.data.token;

        localStorage.setItem("accessToken", token);

        return await axios.get(
          `http://localhost:8000/api/update/user/${userId}`,
          user,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateUserFunc();
    await fetchData();
    setUpdateUserShow(false);
  };
  return (
    <div className="absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-70%] z-1">
      <div className="bg-p2 flex flex-col justify-start items-center p-8">
        {/* --- */}
        <div className="flex items-center justify-between w-full mb-8">
          <h3 className="h3">Edit User</h3>
          <X size={18} onClick={() => setUpdateUserShow(false)} />
        </div>
        {/* --- */}
        <form action="" onSubmit={handleSubmit}>
          <div className="input-row">
            <label htmlFor="name" className="label">
              FULL NAME
            </label>
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleInputChange}
              id="name"
              placeholder="Zain Hassan"
              className="input-field"
            />
          </div>
          <div className="input-row">
            <label htmlFor="email" className="label">
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleInputChange}
              id="email"
              placeholder="zain@email.com"
              className="input-field"
            />
          </div>
          <div className="flex gap-4">
            <div className="input-row flex flex-1">
              <label htmlFor="role" className="label">
                ROLE
              </label>
              <select
                name="role"
                value={user.role}
                onChange={handleInputChange}
                id="role"
                className="input-field-select"
              >
                <option value="admin">Admin</option>
                <option value="editor">Editor</option>
                <option value="viewer">Viewer</option>
              </select>
            </div>
            <div className="input-row flex flex-1">
              <label htmlFor="status" className="label">
                STATUS
              </label>
              <select
                name="status"
                id="status"
                value={user.status}
                onChange={handleInputChange}
                className="input-field-select"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setUpdateUserShow(false)}
              className="btn-secon flex-1"
            >
              CANCEL
            </button>
            <button type="submit" className="btn-primary flex-1">
              SAVE CHANGES
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateUser;
