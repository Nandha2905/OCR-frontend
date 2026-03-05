function DataTable({ items }) {
  if (!items || items.length === 0) {
    return (
      <div className="table-container">
        <p>No items extracted</p>
      </div>
    )
  }

  return (
    <div className="table-container">
      <h3>Invoice Items</h3>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>HSN</th>
            <th>Quantity</th>
            <th>Rate</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.hsn}</td>
              <td>{item.quantity}</td>
              <td>{item.rate}</td>
              <td>{item.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default DataTable