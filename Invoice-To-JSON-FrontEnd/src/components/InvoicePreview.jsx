function InvoicePreview({ file }) {
  if (!file) {
    return (
      <div className="preview-container">
        <p>No invoice selected</p>
      </div>
    )
  }

  const fileURL = URL.createObjectURL(file)

  return (
    <div className="preview-container">
      <h3>Invoice Preview</h3>

      {file.type === "application/pdf" ? (
        <iframe
          src={fileURL}
          title="Invoice Preview"
          width="100%"
          height="500px"
        ></iframe>
      ) : (
        <img
          src={fileURL}
          alt="Invoice Preview"
          className="preview-image"
        />
      )}
    </div>
  )
}

export default InvoicePreview