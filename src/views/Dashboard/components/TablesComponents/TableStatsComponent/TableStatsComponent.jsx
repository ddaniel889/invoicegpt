import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import CustomDropdown from "../../CustomDropdown/CustomDropdown";
import Button from "../../Button/Button";

import { ReactComponent as AddTableIcon } from "../../../assets/addTableIcon.svg";
import { ReactComponent as TableDefaultIcon } from "../../../assets/tableDefaultIcon.svg";

import { getTables } from "../../../../../actions/user";

export const TableStatsComponent = ({ stats, styles, typeIcons, tables, setTablesFiltered }) => {
  const { t } = useTranslation(["Contacts", "Assets"]);
  const [selectedByTitle, setSelectedByTitle] = useState({});
  if (!stats || stats.length === 0) return null;

  return stats.map((stat, index) => {
    const isNewTable = stat.title === "newTable";

    let options = [];
    if (stat.title !== "newTable" && stat.title !== "new Table") {
      options = tables?.filter((table) => table.type === stat.title).map((table) => table.name)
    } else if (stat.title === "new Table") {
      options = tables?.map((table) => table.name)
    }

    const optionSelected = selectedByTitle[stat.title] || "";

    return (
      <div
        key={stat.title || index}
        className={`${styles.infoAccount}`}
        onClick={isNewTable ? stat.action : undefined}
        style={{ display: stat.disabled ? 'none' : '' }}
      >
        {stat.title !== "newTable" ? (
          <div className={styles.tableStatsContainer}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div className={styles.iconContainerWhite} >
                {stat.title == "new Table" ? <TableDefaultIcon /> : typeIcons[stat.title]}
              </div>
              <CustomDropdown
                height="25px"
                width="100px"
                placeholder={t(stat.title)}
                options={options}
                selectedOption={optionSelected}
                setSelectedOption={(option) => {
                  setSelectedByTitle((prev) => ({ ...prev, [stat.title]: option }))
                  setTablesFiltered(tables?.filter((table) => table.name === option))
                }}
                father={"tableStats"}
                arrowSizeCustom={12}
                generalStyleFilterSort={{
                  background: "transparent",
                  minWidth: "10px",
                  color: "var(--black)",
                  padding: "0px",
                  maxWidth: "max-content",
                }}
              />
            </div>

            <div className={styles.tableStatsButtonsContainer}>
              <button style={{ padding: "4px 10px 6px", borderRadius: "10px", border: "none", backgroundColor: "#ECEEF2" }}>
                {stat.title !== "new Table" ? (
                  <span>{tables?.filter((table) => table.type === stat.title)?.length || 0} registros</span>
                ) : (
                  <span>{tables?.length || 0} registros</span>
                )}
              </button>
              <button style={{ padding: "4px 10px 6px", borderRadius: "10px", backgroundColor: "white", border: "1px solid #e5e5e5" }}>
                <span> 0 relaciones</span>
              </button>
            </div>
          </div>
        ) : (
          <div className={styles.addTableContainer} onClick={() => {
            stat.action()
          }}>
            <AddTableIcon />
            <h3>{t(stat.title)}</h3>
          </div>
        )}
      </div>
    );
  });
};