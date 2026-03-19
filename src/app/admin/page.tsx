"use client";

import { useCallback, useEffect, useState } from "react";
import Button from "@/components/common/Button";
import { Message } from "@/types";

export default function AdminPage() {
  const apiBaseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [warning, setWarning] = useState(true);

  const fetchMessages = useCallback(async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`);
      const data = await response.json();
      if (data.success) {
        setMessages(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch messages:", error);
    } finally {
      setLoading(false);
    }
  }, [apiBaseUrl]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message?")) return;

    try {
      const response = await fetch(`${apiBaseUrl}/api/messages/${id}`, { method: "DELETE" });
      const data = await response.json();

      if (data.success) {
        setMessages(messages.filter((msg) => msg._id !== id));
        setSelectedMessage(null);
        alert("Message deleted successfully");
      }
    } catch (error) {
      console.error("Failed to delete message:", error);
      alert("Error deleting message");
    }
  };

  if (warning) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center px-4">
        <div className="max-w-md bg-gradient-to-br from-secondary to-primary border border-accent-light/20 rounded-lg p-8">
          <div className="text-4xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-accent mb-4">Admin Panel</h1>
          <p className="text-text-light/70 mb-6">
            This is a basic admin panel. In production, implement proper authentication (NextAuth.js or similar) to protect this page.
          </p>
          <div className="space-y-3">
            <Button onClick={() => setWarning(false)} variant="primary" className="w-full">
              Continue to Dashboard
            </Button>
            <Button href="/" variant="secondary" className="w-full">
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-text-light">
            Admin <span className="text-accent">Dashboard</span>
          </h1>
          <Button href="/" variant="secondary" size="sm">
            Back to Home
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Messages List */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-secondary to-primary border border-accent-light/20 rounded-lg p-6">
              <h2 className="text-xl font-bold text-accent mb-4">
                Messages ({messages.length})
              </h2>

              {loading ? (
                <div className="text-text-light/50">Loading...</div>
              ) : messages.length === 0 ? (
                <div className="text-text-light/50">No messages yet</div>
              ) : (
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {messages.map((msg) => (
                    <button
                      key={msg._id}
                      onClick={() => setSelectedMessage(msg)}
                      className={`w-full text-left p-3 rounded transition-all border ${
                        selectedMessage?._id === msg._id
                          ? "bg-accent/20 border-accent-light/50"
                          : "bg-primary/50 border-accent-light/20 hover:border-accent-light/50"
                      }`}
                    >
                      <div className="font-semibold text-accent text-sm truncate">
                        {msg.name}
                      </div>
                      <div className="text-xs text-text-light/50 truncate">
                        {msg.email}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Message Detail */}
          <div className="lg:col-span-2">
            {selectedMessage ? (
              <div className="bg-gradient-to-br from-secondary to-primary border border-accent-light/20 rounded-lg p-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-accent mb-4">
                    {selectedMessage.name}
                  </h2>

                  <div className="space-y-3 mb-6">
                    <div>
                      <label className="text-xs font-semibold text-accent-light uppercase">
                        Email
                      </label>
                      <p className="text-text-light/70">
                        <a
                          href={`mailto:${selectedMessage.email}`}
                          className="hover:text-accent transition-colors"
                        >
                          {selectedMessage.email}
                        </a>
                      </p>
                    </div>

                    {selectedMessage.phone && (
                      <div>
                        <label className="text-xs font-semibold text-accent-light uppercase">
                          Phone
                        </label>
                        <p className="text-text-light/70">
                          <a
                            href={`tel:${selectedMessage.phone}`}
                            className="hover:text-accent transition-colors"
                          >
                            {selectedMessage.phone}
                          </a>
                        </p>
                      </div>
                    )}

                    {selectedMessage.service && (
                      <div>
                        <label className="text-xs font-semibold text-accent-light uppercase">
                          Service Interest
                        </label>
                        <p className="text-text-light/70">{selectedMessage.service}</p>
                      </div>
                    )}

                    <div>
                      <label className="text-xs font-semibold text-accent-light uppercase">
                        Submitted
                      </label>
                      <p className="text-text-light/70">
                        {selectedMessage.createdAt
                          ? new Date(selectedMessage.createdAt).toLocaleString()
                          : "N/A"}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-accent-light uppercase">
                      Message
                    </label>
                    <div className="bg-primary/50 border border-accent-light/20 rounded p-4 mt-2 text-text-light/70 max-h-40 overflow-y-auto">
                      {selectedMessage.message}
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-6 border-t border-accent-light/20">
                  <Button
                    onClick={() =>
                      handleDelete(selectedMessage._id || selectedMessage.id || "")
                    }
                    variant="outline"
                    size="md"
                  >
                    Delete
                  </Button>
                  <a
                    href={`mailto:${selectedMessage.email}`}
                    className="px-6 py-3 bg-gradient-to-r from-accent to-accent-light text-primary font-semibold rounded-lg hover:shadow-lg transition-all text-center"
                  >
                    Reply via Email
                  </a>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-secondary to-primary border border-accent-light/20 rounded-lg p-8 text-center">
                <div className="text-6xl mb-4">📧</div>
                <p className="text-text-light/70">
                  Select a message to view details
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-accent/10 border border-accent-light/30 rounded-lg p-6 mt-12">
          <h3 className="text-lg font-bold text-accent mb-3">Security Notice</h3>
          <ul className="text-text-light/70 space-y-2 text-sm">
            <li>
              ✓ This admin panel is currently unprotected. Implement authentication in production.
            </li>
            <li>✓ Use environment variables to secure sensitive data.</li>
            <li>✓ Consider using NextAuth.js or similar for user authentication.</li>
            <li>✓ Add role-based access control (RBAC) for multi-user setups.</li>
            <li>✓ Enable HTTPS and set secure cookies in production.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
