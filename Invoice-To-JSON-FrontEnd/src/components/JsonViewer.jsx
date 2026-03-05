function JsonViewer({ data }) {

  if (!data) {
    return (
      <div className="json-container">
        <p>No JSON data available</p>
      </div>
    )
  }

  return (
    <div className="json-container">
      <h3>Extracted JSON</h3>

      <pre>
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  )
}

export default JsonViewer