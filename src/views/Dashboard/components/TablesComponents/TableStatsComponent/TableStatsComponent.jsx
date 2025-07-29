import { useTranslation } from "react-i18next";
export const TableStatsComponent = ({ stats, styles}) => {
  const { t } = useTranslation(["Contacts", "Assets"]);
  if (!stats || stats.length === 0) return null;
  
  return stats.map((stat, index) => {
    const isNewTable = stat.title === "newTable";
    
    return (
      <div
        key={index}
        className={`${styles.infoAccount} ${isNewTable ? styles.newTable : ""}`}
        onClick={isNewTable ? stat.action : undefined}
      >
        <h3>{t(stat.title)}</h3>
        <p>{stat.total}</p>
      </div>
    );
  });
};