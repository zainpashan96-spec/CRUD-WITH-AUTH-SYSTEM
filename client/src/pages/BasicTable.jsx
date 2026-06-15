import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Activity,
  ChevronDown,
  Pencil,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import CreateUser from "../components/CreateUser.jsx";
import UpdateUser from "../components/UpdateUser.jsx";
import { NavLink } from "react-router-dom";

const BasicTable = () => {
  const [data, setData] = useState([]);
  const [addUser, setAddUser] = useState(false);
  const [updateUserShow, setUpdateUserShow] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterUsers, setFilterUsers] = useState([]);
  const [users, setUsers] = useState([]);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      const users = await axios.get("http://localhost:8000/api/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setData(users.data);
      setUsers(users.data);
      setFilterUsers(users.data);
    } catch (error) {
      if (error.response.status === 401) {
        const res = await axios.post(
          "http://localhost:8000/api/auth/refresh-token",
          {},
          { withCredentials: true },
        );

        const token = res.data.token;

        localStorage.setItem("accessToken", token);

        return await axios.get("http://localhost:8000/api/users", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteUser = async (id) => {
    try {
      const token = localStorage.getItem("accessToken");

      await axios.delete(`http://localhost:8000/api/delete/user/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const newData = data.filter((user) => {
        return user._id !== id;
      });
      setData(newData);
    } catch (error) {
      if (error.response.status === 401) {
        const res = await axios.post(
          "http://localhost:8000/api/auth/refresh-token",
          {},
          { withCredentials: true },
        );

        const token = res.data.token;

        localStorage.setItem("accessToken", token);

        return await axios.get(`http://localhost:8000/api/delete/user/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }
    }
  };

  const totalUsers = data.length;

  const totalAdmins = data.filter((user) => user.role === "admin").length;

  const activeUsers = data.filter((user) => user.status === "active").length;

  const searchUsers = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      const res = await axios.get(
        `http://localhost:8000/api/search/user?name=${search}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setData(res.data);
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
          `http://localhost:8000/api/search/user?name=${search}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
      }
    }
  };

  const columnHelper = createColumnHelper();

  const columns = [
    columnHelper.accessor(
      (row) => {
        return {
          name: row.name,
          email: row.email,
        };
      },
      {
        id: "name",
        header: () => (
          <span className="table-header">
            NAME
            <ChevronDown size={16} />
          </span>
        ),
        cell: (info) => {
          const { name, email } = info.getValue();
          const arr = name.split(" ");
          let firstLetter = arr[0][0];
          let final;

          if (arr.length === 1) {
            final = firstLetter;
          } else if (arr.length > 1) {
            const secondLetter = arr[1][0];
            final = firstLetter + secondLetter;
          }

          return (
            <div className="flex gap-3">
              <div className="w-[32px] h-[32px] bg-s1 flex items-center justify-center text-p2 text-[12px]">
                {final.toUpperCase()}
              </div>
              <div className="flex flex-col">
                <div className="text-[14px] text-s1 font-inter">{name}</div>
                <span className="text-[12px] text-primary font-inter">
                  {email}
                </span>
              </div>
            </div>
          );
        },
      },
    ),
    columnHelper.accessor("role", {
      id: "role",
      header: () => (
        <span className="table-header">
          ROLE
          <ChevronDown size={16} />
        </span>
      ),
      cell: (info) => {
        const role = info.getValue().toUpperCase();
        return (
          <>
            {role === "EDITOR" && (
              <span className="text-[12px] bg-[#e8e6e0] border border-border-p1 py-1 px-[10px] text-s1">
                {role}
              </span>
            )}

            {role === "VIEWER" && (
              <span className="text-[12px] text-primary py-1 px-[10px] bg-[#e8e6e0]">
                {role}
              </span>
            )}

            {role === "ADMIN" && (
              <span className="text-[12px] bg-s1 text-p2 py-1 px-[10px]">
                {role}
              </span>
            )}
          </>
        );
      },
    }),
    columnHelper.accessor("status", {
      id: "status",
      header: () => (
        <span className="table-header">
          STATUS
          <ChevronDown size={16} />
        </span>
      ),
      cell: (info) => {
        const status = info.getValue();
        const finalStatus = status.charAt(0).toUpperCase() + status.slice(1);
        return (
          <>
            {status === "active" && (
              <div className="flex items-center gap-3">
                <div className="w-[6px] h-[6px] rounded-full bg-green-500" />
                <span className="text-[12px] text-primary">{finalStatus}</span>
              </div>
            )}
            {status === "inactive" && (
              <div className="flex items-center gap-3">
                <div className="w-[6px] h-[6px] rounded-full bg-primary" />
                <span className="text-[12px] text-primary">{finalStatus}</span>
              </div>
            )}
          </>
        );
      },
    }),
    columnHelper.display({
      id: "lastLogin",
      header: () => (
        <span className="table-header">
          LAST LOGIN
          <ChevronDown size={16} />
        </span>
      ),
      cell: () => {
        const date = new Date().toISOString().split("T")[0];
        return (
          <span className="py-4 px-6 text-[12px] text-primary">{date}</span>
        );
      },
    }),
    columnHelper.display({
      id: "actions",
      header: () => <span className="table-header">ACTIONS</span>,
      cell: ({ row }) => {
        const rowData = row.original;
        return (
          <span className="flex gap-2 py-4 px-6">
            <Pencil
              size={16}
              onClick={() => {
                setSelectedUserId(rowData._id);
                setUpdateUserShow(true);
              }}
              className="text-primary"
            />
            <Trash2
              size={16}
              onClick={() => deleteUser(rowData._id)}
              className="text-primary"
            />
          </span>
        );
      },
    }),
  ];

  const table = useReactTable({
    columns,
    data: filterUsers,
    getCoreRowModel: getCoreRowModel(),
  });

  const showAllAdmins = () => {
    const onlyAdmins = users.filter((user) => user.role === "admin");
    setFilterUsers(onlyAdmins);
  };

  const showAllViewers = () => {
    const onlyViewer = users.filter((user) => user.role === "viewer");
    setFilterUsers(onlyViewer);
  };

  const showAllEditors = () => {
    const onlyEditor = users.filter((user) => user.role === "editor");
    setFilterUsers(onlyEditor);
  };

  const showAllUsers = () => {
    setFilterUsers(users);
  };

  return (
    <div className="container container-main">
      <div className="flex flex-col">
        {/* --- */}
        <div className="flex gap-4 mb-10">
          <div className="user-info">
            <div className="user-info-box">
              <p>TOTAL USERS</p>
              <Users size={16} />
            </div>
            <span className="text-[32px] font-inter">{totalUsers}</span>
          </div>
          <div className="user-info">
            <div className="user-info-box">
              <p>ACTIVE</p>
              <Activity size={16} />
            </div>
            <span className="text-[32px] font-inter">{activeUsers}</span>
          </div>
          <div className="user-info">
            <div className="user-info-box">
              <p>ADMINS</p>
              <ShieldCheck size={16} />
            </div>
            <span className="text-[32px] font-inter">{totalAdmins}</span>
          </div>
        </div>
        {/* --- */}
        <div className="flex justify-between mb-[24px]">
          <div className="flex gap-3">
            <div className="flex items-center justify-center gap-2 bg-s2 border border-border-p1 py-[10px] pr-4 pl-[36px]">
              <Search size={14} className="text-primary" />
              <input
                type="search"
                name="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search users..."
                className="outline-none bg-none"
              />
            </div>
            <div className="flex gap-1">
              <button className="table-btn" onClick={() => showAllUsers()}>
                All
              </button>
              <NavLink>
                <button className="table-btn" onClick={() => showAllAdmins()}>
                  Admin
                </button>
              </NavLink>
              <NavLink>
                <button className="table-btn" onClick={() => showAllEditors()}>
                  Editor
                </button>
              </NavLink>
              <NavLink>
                <button className="table-btn" onClick={() => showAllViewers()}>
                  Viewer
                </button>
              </NavLink>
            </div>
          </div>
          <button
            className="inline-flex items-center justify-center gap-2 bg-s1 text-p2 py-[10px] px-3"
            onClick={() => setAddUser(true)}
          >
            <Plus size={16} />
            NEW USER
          </button>
          {addUser && (
            <CreateUser setAddUser={setAddUser} fetchData={fetchData} />
          )}
        </div>
        {/* --- */}
        <table>
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="border border-border-p1">
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="py-3 px-6">
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border border-border-p1">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="py-3 px-6">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {updateUserShow && (
          <UpdateUser
            setUpdateUserShow={setUpdateUserShow}
            userId={selectedUserId}
            fetchData={fetchData}
          />
        )}
      </div>
    </div>
  );
};

export default BasicTable;
