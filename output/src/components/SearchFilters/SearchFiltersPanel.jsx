import { useEffect, useMemo, useRef, useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import ChipMultiSelect from "../ChipSelect/ChipMultiSelect";
import {
  ACCESS_CONTROL_TYPE_OPTIONS,
  CASE_CATEGORY_OPTIONS,
  ROLE_OPTIONS,
  getSubCategoryOptions,
} from "../../data/filterOptions";
import "./SearchFiltersPanel.css";

const DEFAULT_ROLE = "Branch Manager";
const DEFAULT_ACCESS_TYPE = "Field Level";
const DEFAULT_CATEGORIES = ["NRI", "Corporate"];
const DEFAULT_SUB_CATEGORIES = ["Address Update", "Stop Check"];

function SearchFiltersPanel({ onSearch, onClear }) {
  const [role, setRole] = useState(DEFAULT_ROLE);
  const [accessType, setAccessType] = useState(DEFAULT_ACCESS_TYPE);
  const [caseCategories, setCaseCategories] = useState(DEFAULT_CATEGORIES);
  const [caseSubCategories, setCaseSubCategories] = useState(
    DEFAULT_SUB_CATEGORIES
  );
  const [isAccessTypeOpen, setIsAccessTypeOpen] = useState(false);
  const [isRoleOpen, setIsRoleOpen] = useState(false);
  const roleRef = useRef(null);
  const accessTypeRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (roleRef.current && !roleRef.current.contains(event.target)) {
        setIsRoleOpen(false);
      }
      if (
        accessTypeRef.current &&
        !accessTypeRef.current.contains(event.target)
      ) {
        setIsAccessTypeOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const subCategoryOptions = useMemo(
    () => getSubCategoryOptions(caseCategories),
    [caseCategories]
  );

  const handleCategoriesChange = (nextCategories) => {
    setCaseCategories(nextCategories);
    const allowed = getSubCategoryOptions(nextCategories);
    setCaseSubCategories((prev) =>
      prev.filter((item) => allowed.includes(item))
    );
  };

  const handleClear = () => {
    setRole("");
    setAccessType("");
    setCaseCategories([]);
    setCaseSubCategories([]);
    setIsAccessTypeOpen(false);
    setIsRoleOpen(false);
    onClear?.();
  };

  const handleSearch = () => {
    onSearch?.({
      role,
      accessType,
      caseCategories,
      caseSubCategories,
    });
  };

  return (
    <section className="searchFiltersPanel">
      <h3 className="searchFiltersPanel__title">Search Criteria</h3>

      <div className="searchFiltersPanel__row">
        <div className="searchFiltersPanel__field">
          <label>Role *</label>
          <div className="searchFiltersPanel__dropdown" ref={roleRef}>
            <button
              type="button"
              className="searchFiltersPanel__textInput"
              onClick={() => setIsRoleOpen((open) => !open)}
              aria-expanded={isRoleOpen}
            >
              <span className={role ? undefined : "searchFiltersPanel__placeholder"}>
                {role || "Select role"}
              </span>
              <Search size={16} />
            </button>
            {isRoleOpen && (
              <ul className="searchFiltersPanel__menu">
                {ROLE_OPTIONS.map((option) => (
                  <li key={option}>
                    <button
                      type="button"
                      className={`searchFiltersPanel__option${
                        option === role ? " is-selected" : ""
                      }`}
                      onClick={() => {
                        setRole(option);
                        setIsRoleOpen(false);
                      }}
                    >
                      {option}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="searchFiltersPanel__field">
          <label>Access Control Type *</label>
          <div className="searchFiltersPanel__dropdown" ref={accessTypeRef}>
            <button
              type="button"
              className="searchFiltersPanel__selectInput"
              onClick={() => setIsAccessTypeOpen((open) => !open)}
              aria-expanded={isAccessTypeOpen}
            >
              <span
                className={
                  accessType ? undefined : "searchFiltersPanel__placeholder"
                }
              >
                {accessType || "Select type"}
              </span>
              <ChevronDown size={14} />
            </button>
            {isAccessTypeOpen && (
              <ul className="searchFiltersPanel__menu">
                {ACCESS_CONTROL_TYPE_OPTIONS.map((option) => (
                  <li key={option}>
                    <button
                      type="button"
                      className={`searchFiltersPanel__option${
                        option === accessType ? " is-selected" : ""
                      }`}
                      onClick={() => {
                        setAccessType(option);
                        setIsAccessTypeOpen(false);
                      }}
                    >
                      {option}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="searchFiltersPanel__field">
          <label>Case Category</label>
          <ChipMultiSelect
            options={CASE_CATEGORY_OPTIONS}
            selectedValues={caseCategories}
            onChange={handleCategoriesChange}
          />
        </div>
      </div>

      <div className="searchFiltersPanel__row">
        <div className="searchFiltersPanel__field">
          <label>Case Sub-category</label>
          <ChipMultiSelect
            options={subCategoryOptions}
            selectedValues={caseSubCategories}
            onChange={setCaseSubCategories}
          />
        </div>
      </div>

      <div className="searchFiltersPanel__actions">
        <button className="searchFiltersPanel__clearBtn" onClick={handleClear}>
          Clear
        </button>
        <button className="searchFiltersPanel__searchBtn" onClick={handleSearch}>
          Search
        </button>
      </div>
    </section>
  );
}

export default SearchFiltersPanel;
