"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getEmployee, getDocuments, uploadDocument, documentUrl } from "../../api";
import Navbar from "../../Navbar";

export default function EmployeeDetailPage() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loadError, setLoadError] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  async function loadEmployee() {
    try {
      setEmployee(await getEmployee(id));
    } catch {
      setLoadError("Couldn't load this employee.");
    }
  }

  async function loadDocuments() {
    try {
      setDocuments(await getDocuments(id));
    } catch {
      setDocuments([]);
    }
  }

  useEffect(() => {
    loadEmployee();
    loadDocuments();
  }, [id]);

  async function handleUpload() {
    if (!selectedFile) return;
    setUploading(true);
    setUploadError("");
    try {
      await uploadDocument(id, selectedFile);
      setSelectedFile(null);
      loadDocuments();
    } catch (err) {
      setUploadError(err.message || "Upload failed. Try again.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <Navbar />
      <main className="page" style={{ maxWidth: "640px" }}>
        <div className="breadcrumb">
          <Link href="/dashboard">Departments</Link> / Employee
        </div>

        {loadError && <p className="error-banner">{loadError}</p>}

        {employee && (
          <>
            <h1 className="page-title">{employee.name}</h1>
            <div className="status-line">
              {employee.role} ·
              <span className={employee.status === "active" ? "badge-active" : "badge-inactive"}>
                {employee.status}
              </span>
            </div>
            <Link href={`/employees/${id}/edit`} style={{ color: "#A0522D", fontSize: "14px", textDecoration: "none" }}>
  Edit details →
</Link>

            <div className="detail-card">
              <p><strong>Email:</strong> {employee.email}</p>
              <p><strong>Phone:</strong> {employee.phone}</p>
              <p><strong>Salary:</strong> {employee.salary}</p>
            </div>
          </>
        )}

        <h2 className="section-title">Documents</h2>

        <div className="doc-list">
          {documents.length === 0 ? (
            <p className="empty-state">No documents uploaded yet.</p>
          ) : (
            documents.map((doc) => (
              <div key={doc.document_id} className="doc-row">
                <span>{doc.file_name}</span>
                <a href={documentUrl(doc.storage_path)} target="_blank" rel="noopener noreferrer" style={{ color: "#A0522D", fontWeight: 500, textDecoration: "none" }}>
                  View →
                </a>
              </div>
            ))
          )}
        </div>

        <div className="upload-card">
          <h3 style={{ fontSize: "14px", fontWeight: 600, marginBottom: "16px" }}>Upload a new document</h3>
          {uploadError && <p className="error-banner">{uploadError}</p>}
          <div className="upload-row">
            <input
              type="file"
              onChange={(e) => setSelectedFile(e.target.files[0] || null)}
              className="field-input"
            />
            <button onClick={handleUpload} disabled={!selectedFile || uploading} className="btn-primary" style={{ whiteSpace: "nowrap" }}>
              {uploading ? "Uploading…" : "Upload"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}