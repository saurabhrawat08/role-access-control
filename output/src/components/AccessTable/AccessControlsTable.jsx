import { Eye, Pencil, Filter } from "lucide-react";
import "./AccessControlsTable.css";

function AccessControlsTable({ rows }) {
  return (
    <section className="accessControlsTable">
      <div className="accessControlsTable__header">
        <h3>Access Controls</h3>
        <Filter size={16} />
      </div>

      <table>
        <thead>
          <tr>
            <th>Case Category</th>
            <th>Case Sub-category</th>
            <th>Field Name</th>
            <th>Access Type</th>
            <th>Masking Preview</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="accessControlsTable__row">
              <td>{row.caseCategory}</td>
              <td>{row.caseSubCategory}</td>
              <td>{row.fieldName}</td>
              <td>{row.accessType}</td>
              <td>{row.maskingPreview}</td>
              <td className="accessControlsTable__actions">
                <Eye size={16} />
                <Pencil size={16} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default AccessControlsTable;