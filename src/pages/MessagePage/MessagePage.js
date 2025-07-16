import React, { Component } from "react";
import axios from "axios";
import { io } from "socket.io-client";

const SOCKET_SERVER = "http://localhost:6366";
const API_BASE = "http://localhost:6366/api";

class MessagesPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      users: [],
      messages: [],
      selectedUserId: null,
      newMessage: "",
      socket: null,
      currentUserId: null,
    };
  }

  async componentDidMount() {
    const storedUser = localStorage.getItem("adminuser");
    const token = localStorage.getItem("token");

    if (!storedUser || !token) {
      console.error("❌ User or token missing from localStorage");
      return;
    }

    const currentUser = JSON.parse(storedUser);
    const currentUserId = currentUser.userId || currentUser._id;

    const socket = io(SOCKET_SERVER);
    this.setState({ socket, currentUserId });

    socket.on("receive-message", this.handleSocketReceive);

    try {
      const res = await axios.post(`${API_BASE}/getAllUser`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const users = res.data.data
        .filter((u) => u._id !== currentUserId)
        .map((user) => ({
          id: user._id,
          name: user.name,
          role: user.role,
        }));

      this.setState(
        {
          users,
          selectedUserId: users[0]?.id || null,
        },
        () => {
          if (this.state.selectedUserId) {
            this.loadConversation(this.state.selectedUserId);
          }
        }
      );
    } catch (err) {
      console.error("❌ Error fetching users", err?.response?.data || err);
    }
  }

  componentWillUnmount() {
    const { socket } = this.state;
    if (socket) socket.disconnect();
  }

  handleSocketReceive = (msg) => {
    const { selectedUserId, currentUserId } = this.state;

    if (
      (msg.sender._id === currentUserId && msg.receiver._id === selectedUserId) ||
      (msg.sender._id === selectedUserId && msg.receiver._id === currentUserId)
    ) {
      this.setState((prevState) => ({
        messages: [...prevState.messages, msg],
      }));
    }
  };

  loadConversation = async (userId) => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get(`${API_BASE}/conversation/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      this.setState({ messages: res.data.data || [], selectedUserId: userId });
    } catch (err) {
      console.error("Error loading conversation", err);
    }
  };

  handleUserSelect = (id) => {
    this.loadConversation(id);
  };

  handleMessageChange = (e) => {
    this.setState({ newMessage: e.target.value });
  };

  handleSend = async () => {
    const { newMessage, selectedUserId, socket } = this.state;
    const token = localStorage.getItem("token");

    if (!newMessage.trim()) return;

    try {
      const res = await axios.post(
        `${API_BASE}/send`,
        {
          content: newMessage,
          receiverId: selectedUserId,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const sentMsg = res.data.data;

      this.setState((prev) => ({
        messages: [...prev.messages, sentMsg],
        newMessage: "",
      }));

      socket.emit("send-message", sentMsg);
    } catch (err) {
      console.error("Send message failed", err);
    }
  };

  render() {
    const { users, messages, selectedUserId, newMessage, currentUserId } = this.state;
    const selectedUser = users.find((u) => u.id === selectedUserId);

    return (
      <div className="flex h-screen overflow-hidden bg-gray-100">
        {/* Sidebar */}
        <div className="w-72 bg-white border-r p-4">
          <div className="text-xl font-semibold pb-4">Users</div>
          <input
            type="text"
            placeholder="Search"
            className="w-full p-2 border rounded mb-4"
          />
          <div className="space-y-2 overflow-y-auto max-h-[80vh]">
            {users.map((user) => (
              <div
                key={user.id}
                className={`p-2 rounded cursor-pointer hover:bg-gray-100 ${
                  selectedUserId === user.id ? "bg-gray-100" : ""
                }`}
                onClick={() => this.handleUserSelect(user.id)}
              >
                <div className="font-semibold">{user.name}</div>
                <div className="text-xs text-gray-500">{user.role}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Chat */}
        <div className="flex-1 flex flex-col bg-white">
          {/* Header */}
          {selectedUser && (
            <div className="flex items-center p-4 border-b">
              <div className="w-10 h-10 rounded-full bg-green-400 flex items-center justify-center text-white font-bold">
                {selectedUser?.name?.charAt(0)}
              </div>
              <div className="ml-3">
                <div className="font-semibold">{selectedUser.name}</div>
                <div className="text-sm text-gray-500">{selectedUser.role}</div>
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {messages.map((msg, index) => {
              const isMine = msg.sender._id === currentUserId;
              return (
                <div
                  key={index}
                  className={`max-w-xs px-3 py-2 rounded-lg text-black ${
                    isMine ? "bg-green-100 self-end ml-auto" : "bg-gray-100 self-start"
                  }`}
                >
                  {msg.content}
                </div>
              );
            })}
          </div>

          {/* Input */}
          <div className="flex border-t p-2">
            <input
              type="text"
              placeholder="Type your message..."
              className="flex-1 p-2 border rounded-l-lg"
              value={newMessage}
              onChange={this.handleMessageChange}
            />
            <button
              onClick={this.handleSend}
              className="bg-green-600 text-white px-4 rounded-r-lg"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default MessagesPage;
