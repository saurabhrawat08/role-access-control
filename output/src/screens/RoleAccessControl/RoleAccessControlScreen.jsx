import { useMemo, useState } from "react";
import TopNavBar from "../../components/TopNav/TopNavBar";
import SearchFiltersPanel from "../../components/SearchFilters/SearchFiltersPanel";
import AccessControlsTable from "../../components/AccessTable/AccessControlsTable";
import accessControlsData from "../../data/accessControlData";
import "./RoleAccessControlScreen.css";

function RoleAccessControlScreen() {
  const [showResults, setShowResults] = useState(false);
  const [filters, setFilters] = useState(null);

  const filteredRows = useMemo(() => {
    if (!filters) return accessControlsData;

    const { caseCategories, caseSubCategories } = filters;

    return accessControlsData.filter((row) => {
      const categoryOk =
        caseCategories.length === 0 ||
        caseCategories.includes(row.caseCategory);
      const subCategoryOk =
        caseSubCategories.length === 0 ||
        caseSubCategories.includes(row.caseSubCategory);

      return categoryOk && subCategoryOk;
    });
  }, [filters]);

  return (
    <div className="roleAccessControlScreen">
      <TopNavBar />

      <main className="roleAccessControlScreen__content">
        <div className="roleAccessControlScreen__breadcrumb">
          Home &gt; Admin &gt; Access Control
        </div>

        <section className="maintainAccessControl">
          <div className="roleAccessControlScreen__header">
            <h2 className="roleAccessControlScreen__title">
              Maintain Role Level Access Control
            </h2>
          </div>

          <SearchFiltersPanel
            onSearch={(nextFilters) => {
              setFilters(nextFilters);
              setShowResults(true);
            }}
            onClear={() => {
              setFilters(null);
              setShowResults(false);
            }}
          />

          {showResults && <AccessControlsTable rows={filteredRows} />}
        </section>
      </main>
    </div>
  );
}

export default RoleAccessControlScreen;
