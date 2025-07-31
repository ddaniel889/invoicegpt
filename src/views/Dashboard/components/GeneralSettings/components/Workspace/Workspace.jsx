import React, { useRef, useState, useEffect } from "react";
import styles from "./Workspace.module.css";
import SearchIconWithIcon from "../../../SearchIconWithIcon/SearchIconWithIcon";
import FiltersDropdownContainer from "../../../FiltersDropdownContainer/FiltersDropdownContainer";
import KIcon from "../../../../assets/KIcon.svg";
import { ReactComponent as FilterIconBars } from "../../../../assets/S3/filterIconBars.svg";
import { ReactComponent as BlackCircleChecked } from "../../../../assets/blackCircleChecked.svg";
import { ReactComponent as GreenStarIcon } from "../../../../assets/GreenStarIcon.svg";
import { ReactComponent as Star } from "../../../../assets/StarYellowIcon.svg";
import { ReactComponent as OptionsDots } from "../../../../assets/S3/horizontalDots.svg";
import ImageEmpty from "../../../../assets/ImageEmpty.svg";
import { useDispatch, useSelector } from "react-redux";

import { useTranslation } from "react-i18next";
import Button from "../../../Button/Button";
import NewWorkspace from "../../../NewWorkspace/NewWorkspace";
import { getWorkspacesByIdAction } from "../../../../../../actions/workspaces";
import { formatAgoDate } from "../../../../../../utils/agoDateUtil";
import { selectedWorkspace, updateAccount } from "../../../../../../actions/user";
import { setSelectedWorkspaceId } from "../../../../../../slices/workspaces";

const Workspace = ({ newWorkspace }) => {
  const [t] = useTranslation("accountSetting");
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState(null);
  const searchInputRef = useRef(null);
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const [selectedOption, setSelectedOption] = useState({
    "Orden Alfabético": "A-Z",
    documents: "Mayor a menor",
    contacts: "Mayor a menor",
    assets: "Mayor a menor",
    monthly: "Mayor a menor",
    total: "Mayor a menor",
  });

  const options = [
    {
      name: "Orden Alfabético",
      label: t("alphabeticOrder"),
      subOptions: [
        { display: "A-Z", value: "A-Z" },
        { display: "Z-A", value: "Z-A" },
      ],
    },
    {
      name: "documents",
      label: t("documents"),
      subOptions: [
        { display: t("higherToLower"), value: "Mayor a menor" },
        { display: t("lowerToHigher"), value: "Menor a mayor" },
      ],
    },
    {
      name: "contacts",
      label: t("contacts"),
      subOptions: [
        { display: t("higherToLower"), value: "Mayor a menor" },
        { display: t("lowerToHigher"), value: "Menor a mayor" },
      ],
    },
    {
      name: "assets",
      label: t("assets"),
      subOptions: [
        { display: t("higherToLower"), value: "Mayor a menor" },
        { display: t("lowerToHigher"), value: "Menor a mayor" },
      ],
    },
  ];
  const { workspaces,selectedWorkspaceId } = useSelector((state) => state.workspace);
  console.log("obteniendo los workspaces desde el slice", workspaces);

  useEffect(() => {
    const getWorkspaces = async () => {
      await dispatch(getWorkspacesByIdAction({ userId: user?.id }));
    };

    getWorkspaces();
  }, []);

  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setActiveMenuId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleEdit = (workspace) => {
    console.log("Editar", workspace);
    // setActiveMenuId(null);
  };

  const handleDelete = (workspace) => {
    console.log("Eliminar", workspace);
    // setActiveMenuId(null);
  };

  const handleSaveUpgrade = async (workspaceId) => {

    const userDataToSave = {
      selectedWorkspace: workspaceId,
    };
    dispatch(selectedWorkspace({ workspaceId: workspaceId }));
    dispatch(setSelectedWorkspaceId(workspaceId));

   
  };
  return (
    <div>
      <div>
        <div className={styles.searchFiltersWorkspace}>
          <SearchIconWithIcon
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            ref={searchInputRef}
          >
            <>
              <div
                style={{ marginLeft: "5px" }}
                className={styles.searchIconsWrappers}
              >
                <img src={KIcon} alt="kIcon" />
              </div>
            </>
          </SearchIconWithIcon>

          <div
            className={styles.filterIconsWrappers}
            onClick={() => setShowFilters((prev) => !prev)}
          >
            <FilterIconBars />
          </div>
        </div>
        {showFilters && (
          <FiltersDropdownContainer
            setSelectedFilters={setSelectedOption}
            selectedFilters={selectedOption}
            options={options}
          />
        )}
      </div>

      <div className={styles.labelContainer}>
      {[...workspaces]
  .sort((a, b) => (a._id === selectedWorkspaceId ? -1 : b._id === selectedWorkspaceId ? 1 : 0))
  .map((workspace) => (
          <div className={styles.workspaceContainer} onClick={() => handleSaveUpgrade(workspace._id)}>
            <div className={styles.headerWorkspace}>
              <div className={styles.headerWorkspaceLeft}>
                <img src={workspace?.image || ImageEmpty} alt="" />
                <div>
                  <div className={styles.workspaceTitle}>
                    <h3>{workspace.title}</h3>
                    <GreenStarIcon />
                    <span className={styles.workspacesDate}>
                      {formatAgoDate({ dateString: workspace.createdAt, t })}
                    </span>
                  </div>
                  <div className={styles.infoUser}>
                    <span className={styles.name}>{user.nombre} rol ·</span>
                    <p className={styles.evaluation}>
                      <Star />
                      4.5
                    </p>
                    <span>
                      {workspace?.createdBy == user?.id
                        ? t("userByUsers")
                        : t("memberForYear")}
                    </span>
                  </div>
                </div>
              </div>
              <div className={styles.headerWorkspaceRight}>
                {workspace._id == selectedWorkspaceId && (
                  <BlackCircleChecked/>
                )}
                <OptionsDots
                  style={{ transform: "rotate(90deg)", cursor: "pointer" }}
                  onClick={() =>
                    setActiveMenuId((prev) =>
                      prev === workspace._id ? null : workspace._id
                    )
                  }
                />
                {activeMenuId === workspace._id && (
                  <div ref={menuRef} className={styles.dropdownMenu}>
                    <div onClick={() => handleEdit(workspace)}>
                      {t("deleteWorkspace")}
                    </div>
                    <div onClick={() => handleDelete(workspace)}>
                      {t("inviteToTeam")}
                    </div>
                    <div onClick={() => handleDelete(workspace)}>
                      {t("editRating")}
                    </div>
                    <div onClick={() => handleDelete(workspace)}>
                      {t("leaveWorkspace")}
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div>asdf</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Workspace;
