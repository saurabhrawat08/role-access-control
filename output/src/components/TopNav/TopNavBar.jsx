import { Search, Bell, UserCircle2, ChevronDown } from "lucide-react";
import "./TopNavBar.css";

function TopNavBar() {
  return (
    <header className="topNavBar">
      <div className="topNavBar__logo">Logo</div>

      <div className="topNavBar__searchGroup">
        <button className="topNavBar__categoryBtn">
          Category <ChevronDown size={14} />
        </button>
        <div className="topNavBar__searchBox">
          <input type="text" placeholder="Search" />
          <Search size={16} className="topNavBar__searchIcon" />
        </div>
      </div>

      <div className="topNavBar__actions">
        <Bell size={20} />
        <UserCircle2 size={22} />
      </div>
    </header>
  );
}

export default TopNavBar;
