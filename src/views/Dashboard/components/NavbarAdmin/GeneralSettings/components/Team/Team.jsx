import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import React, { useEffect, useRef, useState } from "react";
import styles from "./Team.module.css";
import { ReactComponent as GreenStarIcon } from "../../../../../assets/GreenStarIcon.svg";
import KIcon from "../../../../../assets/KIcon.svg";
import { ReactComponent as OptionsDots } from "../../../../../assets/S3/horizontalDots.svg";
import Button from "../../../../Button/Button";
import CustomDropdown from "../../../../CustomDropdown/CustomDropdown";
import SearchIconWithIcon from "../../../../SearchIconWithIcon/SearchIconWithIcon";
import SkeletonScreen from "../../../../SkeletonScreen/SkeletonScreen";
import { formatAgoDate } from "../../../../../../../utils/agoDateUtil";
import useFocusShortcut from "../../../../../../../utils/useFocusShortcut";
import FiltersDropdownContainer from "../../../../FiltersDropdownContainer/FiltersDropdownContainer";


import {
  getMembersSelectedWorkspacesAction,
  removeMemberWorkspace,
  updateMemberRole,
} from "../../../../../../../actions/workspaces";



const Team = () => {
  const [t] = useTranslation(["accountSetting", "Preview"]);
  const [activeMenuId, setActiveMenuId] = useState(null);
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const [editingMember, setEditingMember] = useState(null); 
  const [newRole, setNewRole] = useState("");
  useEffect(() => {
    const getWorkspaces = async () => {
      await dispatch(getMembersSelectedWorkspacesAction({ searchTerm }));
    };

    getWorkspaces();
  }, [searchTerm]);

  const { membersWorkspaceSelected, accountInfoInSelectedWorkspace } =
    useSelector((state) => state.workspace);

  const searchInputRef = useRef();
  useFocusShortcut(searchInputRef, "k");

  const formatAgoDateLower = (dateString) => {
  const text = formatAgoDate({ dateString, t });
  return text.charAt(0).toLowerCase() + text.slice(1);
};
  
  const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

  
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

  const handleEditMember = (member) => {
    setEditingMember(member);
    setNewRole(member.role?.type); 
  };
  const handleSaveRole = async (memberId) => {
    const res = await dispatch(
      updateMemberRole({
        workspaceId: workspaceSelected._id,
        memberId,
        role: newRole,
      })
    );
    await dispatch(getMembersSelectedWorkspacesAction({ searchTerm }));

    setEditingMember(null);
    setActiveMenuId(null); 
  };

  const { workspaceSelected } = useSelector((state) => state.workspace);


const [selectedOption, setSelectedOption] = useState({
  alphabeticalOrder: 'aToZ',
  Estado: "all",
  Rol: "all",
});

const options = [
  {
    name: 'alphabeticalOrder',
    label: t("alphabeticalOrder"),
    subOptions: [
      { display: t("aToZ"), value: "A-Z" },
      { display: t("zToA"), value: "Z-A" },
    ],
  },
];

const trRole = (role) =>
  t(`roles.${(role || '').toLowerCase()}`, {
    ns: 'accountSetting',
    defaultValue: capitalize(role || ''),
  });

const allMembers = membersWorkspaceSelected || [];
const pendingMembers = allMembers.filter(
  (m) => (m?.status || "").toLowerCase() === "pending"
);
const regularMembers = allMembers.filter(
  (m) => (m?.status || "").toLowerCase() !== "pending"
);


  return (
    <div className={styles.teamContainer}>
      {membersWorkspaceSelected.length == 0 ? (
        <div className={styles.SkeletonScreenContainer}>
          <SkeletonScreen
            labelText={t("membersNotFound")}
            helperText={t("membersListedHere")}
            showInput={true}
            enableLabelClick={false}
          />
        </div>
      ) : (
        <>
          {accountInfoInSelectedWorkspace && (
            <div className={styles.yourAccountInfo}>
              {accountInfoInSelectedWorkspace?.profileImage ? (
                <img src={accountInfoInSelectedWorkspace.profileImage} alt="" />
              ) : (
                <div className={styles.initial}>
                  {accountInfoInSelectedWorkspace?.name?.slice(0, 1)}
                </div>
              )}
              <div className={styles.info}>
                <div className={styles.row}>
                  <strong className={styles.userName}>{t("you")}</strong>  <GreenStarIcon />
                </div>
                <div className={styles.row}>
                  <p className={styles.roleText}>
                    {trRole(accountInfoInSelectedWorkspace?.role?.title || accountInfoInSelectedWorkspace?.role?.type)}
                  </p>
                </div>
              </div>
              <span>
                {capitalize(t("member"))}{" "}
                {formatAgoDateLower(accountInfoInSelectedWorkspace?.memberSince)}
              </span>


            </div>
          )}

          <div className={styles.searchScope}>
            <SearchIconWithIcon
              ref={searchInputRef}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              stylesComponent={{ padding: "0" }}
              classNameIconRight={styles.searchContainerL}
              placeholder={t("searchTeamMembers", {
                ns: "accountSetting",
                count: membersWorkspaceSelected?.length ?? 0,
              })}
            >
              <FiltersDropdownContainer
                setSelectedFilters={setSelectedOption}
                selectedFilters={selectedOption}
                options={options}
              />
              <div style={{ marginLeft: "5px" }} className={styles.searchIconsWrappers}>
                <img src={KIcon} alt="kIcon" className={styles.kIcon} />
              </div>
            </SearchIconWithIcon>
          </div>


          <div className={styles.accounts}>
                {membersWorkspaceSelected
                  .sort((a, b) => {
                    const ap = (a?.status || '').toLowerCase() === 'pending';
                    const bp = (b?.status || '').toLowerCase() === 'pending';
                    return ap === bp ? 0 : ap ? -1 : 1;
                  })
                  .map((account) => (
                    <div
                        key={account.id}
                        className={`${styles.account} ${
                          account.status === "Pending" ? styles.pendingAccount : ""
                        }`}
                      >
                      <div className={styles.accountHeader}>
                        <div className={styles.container}>
                          <div className={styles.profileImage}>
                            {account?.profileImage ? (
                              <img src={account.profileImage} alt="" />
                            ) : (
                              <div className={styles.initial}>{account.name.slice(0, 1)}</div>
                            )}
                          </div>

                          <div className={styles.infoAccount}>
                            <div className={styles.row}>
                              {account.status === "Pending" ? (
                                <>
                                  <p className={styles.pendingEmail}>{account.email}</p>
                                  <span className={styles.statePending}>{account?.status}</span>
                                </>
                              ) : (
                                <>
                                  <p className={styles.userName1}>
                                    {account?.name} <GreenStarIcon />
                                  </p>
                                  {account.status && (
                                    <span className={styles.state}>{account?.status}</span>
                                  )}
                                </>
                              )}
                            </div>


                            <div className={styles.row}>
                              {account.status === "Pending" ? (
                              
                                <p className={styles.access}>
                                  {trRole(account?.role?.title || account?.role?.type)}
                                </p>
                              ) : (
                                <>
                                  <p className={styles.emailText}>{account.email}</p>
                                  <span className={styles.dotName}>.</span>
                                  <p className={styles.access}>
                                    {trRole(account?.role?.title || account?.role?.type)}
                                  </p>
                                </>
                              )}
                            </div>
                          </div>

                        </div>

                        {account?.memberSince && (
                          <span className={styles.agoDate}>
                            {capitalize(t('member'))}{' '}
                            {formatAgoDateLower(accountInfoInSelectedWorkspace?.memberSince)}
                          </span>
                        )}

                        

                        {activeMenuId === account._id && (
                          <div ref={menuRef} className={styles.dropdownMenu}>
                            <div
                              onClick={(event) => {
                                event.stopPropagation();
                                handleEditMember(account);
                                setActiveMenuId(null);
                              }}
                            >
                              {t('editMember')}
                            </div>
                            {account?._id !== user?.id && (
                              <div
                                onClick={async (e) => {
                                  e.stopPropagation();
                                  await dispatch(
                                    removeMemberWorkspace({
                                      workspaceId: workspaceSelected._id,
                                      memberId: account._id,
                                    })
                                  );
                                  await dispatch(getMembersSelectedWorkspacesAction({ searchTerm }));
                                }}
                              >
                                {t('removeWorkspace')}
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {editingMember && editingMember._id === account._id && (
                        <div className={styles.editMemberInline}>
                          <label>
                            {t('role')}
                            <CustomDropdown
                              placeholder={t('category')}
                              options={(workspaceSelected?.roles ?? []).map((role) => role.title)}
                              selectedOption={newRole?.title || ''}
                              height="31px"
                              textStyles={{ display: 'flex', fontWeight: 300, userSelect: 'none' }}
                              setSelectedOption={(selectedTitle) => {
                                const fullRole = (workspaceSelected?.roles || []).find((r) => r.title === selectedTitle);
                                if (!fullRole) return;
                                setNewRole(fullRole);
                              }}
                            />
                          </label>
                          <div className={styles.editActions}>
                            <Button
                              action={(e) => {
                                e.stopPropagation();
                                setEditingMember(null);
                              }}
                            >
                              {t('cancel')}
                            </Button>
                            <Button
                              action={(e) => {
                                e.stopPropagation();
                                handleSaveRole(account._id);
                              }}
                            >
                              {t('save')}
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
              </div>

        </>
      )}
    </div>
  );
};

export default Team;
