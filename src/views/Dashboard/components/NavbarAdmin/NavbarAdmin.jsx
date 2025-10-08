import { MdLightMode } from "react-icons/md";
import { shallowEqual, useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { v4 as uuidv4 } from 'uuid';
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./NavbarAdmin.module.css";
import { ReactComponent as AddPlus } from "../../assets/addPlus.svg";
import { ReactComponent as BlackCircleChecked } from "../../assets/blackCircleChecked.svg";
import { ReactComponent as ChatIcon } from "../../assets/chatIcon.svg";
import { ReactComponent as DashboardBlackIcon } from "../../assets/DashboardBlackIcon.svg";
import { ReactComponent as DotsNotification } from "../../assets/dotsNotification.svg";
import { ReactComponent as FacturaGPTSVG } from "../../assets/facturaGPTBlackIcon.svg";
import { ReactComponent as GptsBlackIcon } from "../../assets/GptsBlackIcon.svg";
import { ReactComponent as IconClose } from "../../assets/icon-close.svg";
import { ReactComponent as IconNews } from "../../assets/icon-news.svg";
import { ReactComponent as IconSearch } from '../../assets/icon-search.svg';
import { ReactComponent as IconStar } from "../../assets/icon-star.svg";
import { ReactComponent as IconVerify } from "../../assets/iconVerify.svg";
import { ReactComponent as LogoutBlackIcon } from "../../assets/LogoutBlackIcon.svg";
import { ReactComponent as LunaDarkMode } from "../../assets/lunaDarkMode.svg";
import { ReactComponent as MenuMobileIcon } from "../../assets/menuIconBlack.svg";
import { ReactComponent as SettingBlackIcon } from "../../assets/SettingBlackIcon.svg";
import { ReactComponent as Star } from "../../assets/starPlus.svg";
import { ReactComponent as StarPlus } from "../../assets/starPlus.svg";
import { ReactComponent as ImageEmpty } from "../../assets/ImageEmpty.svg";
import IconWorkspace from "../../assets/icon-workspace.svg";
import { ReactComponent as IconOpenWorkspace } from "../../assets/icon-open-workspace.svg";
import { menuOptions } from "./menuOptions.js";
import AddPaymethodPopup from "./AddPaymethodPopup/AddPaymethodPopup";
import AudioWaves from "../AudioWaves/AudioWaves";
import ColorPicker from "../ColorPicker/ColorPicker";
import ConfirmationPopup from "./ConfirmationPopup/ConfirmationPopup";
import ConfirmationWithPasswordPopup from "./ConfirmationWithPasswordPopup/ConfirmationWithPasswordPopup";
import CorporativeModalText from "../CorporativeModalText/CorporativeModalText";
import CreateFolderModal from "../CreateFolderModal/CreateFolderModal";
import DeleteChatAgents from "../DeleteChatAgents/DeleteChatAgents";
import ExploreCommuniti from "../../screens/ExploreCommuniti/ExploreCommuniti";
import FloatingMenu from "./FloatingMenu/FloatingMenu";
import GeneralSettings from "./GeneralSettings/GeneralSettings";
import HelpPopup from "../HelpPopup/HelpPopup";
import InfoExploreCommunity from "../../screens/ExploreCommuniti/InfoExploreCommunity/InfoExploreCommunity";
import InviteToWorkspace from "../NewWorkspace/InviteToWorkspace/InviteToWorkspace";
import MessageDoc from "../MessageDoc/MessageDoc";
import MobileAsidebarNavigation from "./MobileAsidebarNavigation/MobileAsidebarNavigation";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import NavbarNews from "./NavbarNews";
import NewAsset from "../NewAsset/NewAsset";
import NewBIll from "../NewBIll/NewBIll";
import NewContact from "../NewContact/NewContact";
import NewDocument from "./NewDocument/NewDocument";
import NewTable from "./NewTable/NewTable";
import NewTag from "../NewTag/NewTag";
import NewUserInformation from "./NewUserInformation/NewUserInformation";
import Notification from "./Notification/Notification";
import PanelAutomate from "../../screens/Automate/panelAutomate/PanelAutomate";
import ProfileModalTemplate from "../ProfileModalTemplate/ProfileModalTemplate";
import SeeBill from "../Preview/SeeBill/SeeBill";
import SeeHistory from "../SeeHistory/SeeHistory";
import SelectAgentModal from "../../screens/ChatView/SelectAgentModal/SelectAgentModal";
import SelectCurrencyPopup from "../SelectCurrencyPopup/SelectCurrencyPopup";
import SelectLocation from "../SelectLocation/SelectLocation";
import SkeletonScreen from '../SkeletonScreen/SkeletonScreen';
import TableSkeletonContainer from "../TablesComponents/TypedTable/TableSkeletonContainer";
import UpgradePlanWrapper from "../../screens/UpgradePlan/UpgradePlan";
import UserProfileMenuV2 from "./UserProfileMenuV2";
import TokenModal from "./GeneralSettings/components/ConnectedApps/tokenModal/tokenModal";
import CreateParameterPopup from "../CreateParameterPopup/CreateParameterPopup";
import AddDiscount from "../AddDiscount/AddDiscount";
import AddTax from "../AddTax/AddTax";
import AddLocation from "../AddLocation/AddLocation";
import SendEmailModal from "../SendEmailModal/SendEmailModal.jsx";
import { selectedWorkspaceUserId } from '../../../../actions/user'
import {
  getSelectedWorkspace,
  getWorkspacesByIdAction,
  getUserInfoInWorkspaceAction
} from "../../../../actions/workspaces.js";

import { setSelectedWorkspaceId } from "../../../../slices/workspacesSlices.js";

import useColors from "../../../../hooks/NavbarAdmin/useColors.js";
import { getNews } from "../../../../actions/news";
import {
  setBillingStatus,
  setFatherNewBill,
  setGlobalSearch,
  setRoleAutomateSlice,
  setIsEditingAutomation,
  setSelectedAutomationDataSlice,
  setShowModal,
  setTypeContentAutomateSlice,
  setLocation,
  setGlobalTaxQuantity,
  setGlobalDiscountQuantity,
} from "../../../../slices/userSlices";

import {
  createVariable,
  getTableDataFiltered,
  getTables,
  updateAccount,
  saveSearchHistory,
  SearchHistoryInput,
  checkBillingStatus,
  addMemberInvitationUrl,
  getVariable
} from "../../../../actions/user";
import { validateFormulaBasic } from "../../../../actions/formulas";

import {
  getAllNotifications,
} from "../../../../actions/notifications";


import { setNotification } from "../../../../slices/notificationsSlices";
import { deleteAutomation } from "../../../../actions/automate";
import { getAssetsStatusViewed } from "../../../../actions/assets";
import { getAgentById } from "../../../../actions/chat";
import { getContactsStatusViewed } from "../../../../actions/contacts";
import { setTheme, setThemeColor } from "../../../../slices/themeSlices";
import { setFatherNewAsset } from "../../../../slices/assetsSlices.js";
import { setFatherNewContact } from "../../../../slices/contactsSlices.js";
import { usePermissions } from "../../../../utils/usePermissions.js";

import { setConfigurationData } from "../../../../slices/automateSlices.js";
import { setGlobalInfoBill, setIsLoadingLocationNewBill } from "../../../../slices/docsSlices.js";

import { setGlobalTags, setGlobalSelectedTags } from "../../../../slices/userSlices.js";
import { 
  setShowColorPicker, 
  setColorPickerProps, 
  closeColorPicker,
  openColorPicker 
} from "../../../../slices/colorPickerSlices.js";
import CategoryDocument from "./CategoryDocument/CategoryDocument.jsx";




const NavbarAdmin = ({ fromPath, setFromPath = () => { }, setIsOpenSidebar, setActiveFileExplore, }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { unseenCount } = useSelector((state) => state.notifications)

  const { workspaceSelected } = useSelector((state) => state.workspace)
  const [themeStyles, setThemeStyles] = useState(
    document.documentElement?.getAttribute("data-theme")
  );
  const [isMenuOpen2, setIsMenuOpen2] = useState(false);

  const {
    selectedAgent, searchTerm: searchTermState
  } = useSelector((state) => state.chat);
  const { globalInfoBill, isLoadingLocationNewBill, existCreateFolderNewBill } = useSelector((state) => state.docs);
  const [showSelectAgent, setShowSelectAgent] = useState(false);
  const [searchAutomate, setSearchAutomate] = useState();
  const [editingCurrency, setEditingCurrency] = useState(false);
  const [currentSetting, setCurrentSetting] = useState(null);
  const [showWorkspace, setShowWorkspace] = useState(false);
  const [newWorkspace, setNewWorkspace] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [currentSidebarData, setCurrentSidebarData] = useState({});
  const [workspaceData, setWorkspaceData] = useState({
    type: "private",
    typePay: "free",
  });
  const [showInviteToWorkspace, setShowInviteToWorkspace] = useState(false);
  const [userToInvite, setUserToInvite] = useState({
    mergePlanChecked: false,
  });
  const [showMergePlan, setShowMergePlan] = useState(false);
  const globalSearchRef = useRef(null)
  const [hideAutomate, setHideAutomate] = useState(false);
  const [variant, setVariant] = useState('')
  const [roleAutomate, setRoleAutomate] = useState('input')
  const settingsOptions = [
    "general",
    "account",
    "devices",
    "speech",
    "team",
    "getPlus",
    "workspace",
    "team",
    "dataControls",
    "connectedApps",
    "security",
    'newWorkspace'
  ];

  const { unseenCount: unseenCountContact } = useSelector((state) => state.contacts);
  const { unseenCount: unseenCountAsset } = useSelector((state) => state.assets);
  const { shouldShowWorkflows, canCreateWorkflows, isLoadingPermissions } = usePermissions();
  const { canDeleteWorkflows } = usePermissions();

  const [elapsedTime, setElapsedTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const { workspaces, selectedWorkspaceId } = useSelector(
    (state) => ({
      workspaces: state.workspace.workspaces,
      selectedWorkspaceId: state.workspace.selectedWorkspaceId,
    }),
    shallowEqual
  );

  const { currentUserWorkspaceInfo, loadingUserInfo, errorUserInfo, permissionsUserInWorkspace } = useSelector(
    (state) => ({
      currentUserWorkspaceId: state.workspace.selectedWorkspaceId,
      currentUserWorkspaceInfo: state.workspace.currentUserWorkspaceInfo,
      loadingUserInfo: state.workspace.loadingUserInfo,
      errorUserInfo: state.workspace.errorUserInfo,
      permissionsUserInWorkspace: state.workspace.permissionsUserInWorkspace,
    }),
    shallowEqual
  );

  useEffect(() => {
    if (selectedWorkspaceId) {
      if (user) {
        dispatch(getUserInfoInWorkspaceAction({ userId: user?.id, workspaceId: selectedWorkspaceId }));
      }
    }
  }, [selectedWorkspaceId, dispatch]);


  const getAllNotificationsFn = async () => {
    const response = await dispatch(
      getAllNotifications({
        search: '',
        limit: 100,
        skip: 0,

      })
    );

    await dispatch(getContactsStatusViewed({}))
    await dispatch(getAssetsStatusViewed({}))
  };
  useEffect(() => {
    getAllNotificationsFn();
  }, [location?.pathname]);


  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h${minutes.toString().padStart(2, '0')}m`;
    } else if (minutes > 0) {
      return `${minutes}m${secs.toString().padStart(2, '0')}s`;
    } else {
      return `${secs}s`;
    }
  };

  useEffect(() => {
    const updateTimer = () => {
      const startTime = localStorage.getItem('startTime');
      const baseTime = parseInt(localStorage.getItem('baseTime') || '0');
      const isStopped = localStorage.getItem('isStopped') === 'true';

      if (isStopped) {
        setElapsedTime(0);
        setIsPlaying(false);
        return;
      }

      if (!startTime && baseTime > 0) {
        setElapsedTime(baseTime);
        setIsPlaying(false);
      } else if (startTime) {
        const now = Date.now();
        const currentSessionTime = Math.floor((now - parseInt(startTime)) / 1000);
        setElapsedTime(baseTime + currentSessionTime);
        setIsPlaying(true);
      }
    };

    updateTimer();

    const intervalId = setInterval(updateTimer, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const checkMergedPlan = () => {
    setUserToInvite((prev) => ({
      ...prev,
      mergePlanChecked: true,
    }));
  };

  useEffect(() => {
    const translation = localStorage.getItem("translationId");
    setVariant(translation ? translation : 'Factura')

    setThemeStyles(document.documentElement?.getAttribute("data-theme"));

  }, []);

  useEffect(() => {
    const currentPath = location.pathname;

    if (currentPath.includes("settings")) {
      const lastSegment = currentPath.split("/").filter(Boolean).pop();
      const matchedOption = settingsOptions.find(
        (option) => option === lastSegment
      );

      setCurrentSetting(matchedOption || null);
    } else if (location.pathname.includes('news')) {
    } else {
      setCurrentSetting(null);
    }


  }, [location]);




  const handleShowContentAutomate = (
    type,
    automationData,
    fromSelectedAutomation
  ) => {
    if (fromSelectedAutomation) {
      dispatch(setTypeContentAutomateSlice(""))
      setTimeout(() => {
        dispatch(setTypeContentAutomateSlice(type))
        dispatch(setSelectedAutomationDataSlice(automationData))
      }, 300);
    } else {
      dispatch(setTypeContentAutomateSlice(""))
      dispatch(setSelectedAutomationDataSlice(''))
      setTimeout(() => {
        dispatch(setTypeContentAutomateSlice(type))
        dispatch(setSelectedAutomationDataSlice(automationData))
      }, 300);
    }
  };

  const handleSaveUpgrade = async (workspace, workspaceId) => {
      await dispatch(selectedWorkspaceUserId({ workspaceId: workspaceId }));
      await dispatch(setSelectedWorkspaceId(workspaceId));
      await dispatch(getSelectedWorkspace())
  };

  const addFilterPath = (nuevoFiltro) => {
    const searchParams = new URLSearchParams(location.search);
    searchParams.set("automation", nuevoFiltro);

    navigate(
      {
        pathname: location.pathname,
        search: `?${searchParams.toString()}`,
      },
      { replace: true }
    );
  };
  useEffect(() => {
    if (location.search) {
      if (location.search.includes("automation")) {
        const searchParams = new URLSearchParams(location.search);
        const valorOriginal = decodeURIComponent(
          searchParams.get("automation") || ""
        );

        setSearchAutomate(valorOriginal);
        setTimeout(() => {
          if (canCreateWorkflows && !isLoadingPermissions) {
            dispatch(setShowModal('automate'))
            handleShowContentAutomate("workflow", {
              labels: [
                {
                  name: "",
                  conditions: [
                    {
                      title: "",
                      description: "",
                    },
                  ],
                  newCondition: {
                    title: "",
                    description: "",
                  },
                  filters: [
                    {
                      id: Date.now(),
                      conditionCurrency: {
                        title: "",
                        description: "",
                      },
                      conditionOperator: "CONTAINS",
                      conditionValue: "",
                      type: "Condition",
                    },
                  ],
                },
              ],

            })
            dispatch(setRoleAutomateSlice("workflow"))
          }
        }, 0);
      }
    }
  }, [location.search, canCreateWorkflows, isLoadingPermissions]);

  const addMemberInvitationtoUrl = async (tableId) => {
    console.log(workspaceSelected?._id, 'workspaceSelected')

    await dispatch(addMemberInvitationUrl({ email: user?.email, workspaceId: workspaceSelected?._id, tableId}))
  }

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const tableId = searchParams.get('tableId');
    let path = location.pathname.split("/");
    console.log(path, 'path')
    if (path[3] == 'settings' || (path[3] == 'accept-invite' && path[5] == 'settings' || path[3] == 'accept-invite-table')) {
      dispatch(setShowModal('settings'))
      if(path[3] == 'accept-invite-table'){
        addMemberInvitationtoUrl(tableId)        
      }
    }
  }, [location.pathname]);

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const automationId = searchParams.get("automation");

    if (automationId) {
      setIsModalAutomate(true);
      setSelectedAutomationData({
        id: automationId,
      });
    }
  }, []);

  const [seeHistory, setSeeHistory] = useState(false);


  const showModal = useSelector((state) => state.user.showModal);

  const {
    paramModal,
    user,
    showAutomation,
    isWorkBackend,
    typeContentAutomateSlice,
    selectedAutomationDataSlice,
    roleAutomateSlice,
    selectedAutomateToDeleteSlice,
    globalSearch,
    tables,
    tableDataMap,
    assetsTable,
    contactsTable,
    docsTable,
    tablesFiltered,
    billingStatus,
    globalTags,
    globalSelectedTags,
    tableView
  } = useSelector((state) => state.user, shallowEqual);

  const [selectedTags, setSelectedTags] = useState( [])
  const [tags, setTags] = useState( [])


  const {
    showNotification,
  } = useSelector((state) => state.notifications, shallowEqual);


  useEffect(() => {
    dispatch(getTables({ search: globalSearch }))
  }, [globalSearch])

  const [isHoverMixedTable, setIsHoverMixedTable] = useState(false);

  useEffect(() => {
    if (showModal?.name == "add" && showModal?.x && showModal?.y) {
      setIsHoverMixedTable(showModal)
    } else if (showModal?.name == "add" && !showModal?.x && !showModal?.y) {
      return
    } else {
      setIsHoverMixedTable(false)
    }
  }, [showModal])

  useEffect(() => {
    const handleClickOutsideMixedTable = (event) => {
      if (
        isHoverMixedTable &&
        mixedTableRef.current &&
        !mixedTableRef.current.contains(event.target)
      ) {
        dispatch(setShowModal(false));
      }
    };

    const handleEscKey = (event) => {
      if (event.key === 'Escape' && isHoverMixedTable) {
        dispatch(setShowModal(false));
      }
    };

    document.addEventListener('mousedown', handleClickOutsideMixedTable);
    document.addEventListener('keydown', handleEscKey);

    return () => {
      document.removeEventListener('mousedown', handleClickOutsideMixedTable);
      document.removeEventListener('keydown', handleEscKey);
    };
  }, [isHoverMixedTable, dispatch]);


  const { theme } = useSelector((state) => state.theme);
  const { showColorPicker, colorPickerProps } = useSelector((state) => state.colorPicker);
  const { t } = useTranslation("navbarAdmin");

  useEffect(() => {
    const getWorkspaces = async () => {
      await dispatch(getWorkspacesByIdAction({ userId: user?.id, }));
      await dispatch(setSelectedWorkspaceId(user?.selectedWorkspace));
      await dispatch(getSelectedWorkspace())

    };

    getWorkspaces();
  }, [user?.id, dispatch]);


  const [isModalAutomate, setIsModalAutomate] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [billingDetailsLocation, setBillingDetailsLocation] = useState([]);
  const [typeVariableModal, setTypeVariableModal] = useState("category");
  const [showVariableListModal, setShowVariableListModal] = useState(false);
  const [showVariableModal, setShowVariableModal] = useState(false);

  const [showNewTagModal, setShowNewTagModal] = useState(false);
  const [showNewContact, setShowNewContact] = useState(false);
  const [showNewProduct, setShowNewProduct] = useState(false);
  const [showNewBill, setShowNewBill] = useState(false);
  const [selectedAutomationData, setSelectedAutomationData] = useState(null);
  const [seeBill, setSeeBill] = useState(false);

  const [showPlusModal, setShowPlusModal] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [numNotification, setNumNotification] = useState(0);
  const [showChangeCurrencyPopup, setShowChangeCurrencyPopup] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState(
    user?.selectedCurrency || "EUR"
  );

  const [typeDelete, setTypeDelete] = useState("");
  const [fatherLocationModal, setFatherLocationModal] = useState()
  const [deleteChats, setDeleteChats] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [showTokenModal, setShowTokenModal] = useState(false);

  const [typeContentAutomate, setTypeContentAutomate] = useState(null);



  const buttonRef = useRef(null);
  const popupRef = useRef(null);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 });
  const mixedTableRef = useRef(null);
  const workspaceImageRef = useRef(null);
  const workspaceSectionRef = useRef(null);
  const [isWorkspaceSectionOpen, setIsWorkspaceSectionOpen] = useState(false);

  useEffect(() => {
    if (showAutomation) {
      openModalAutomate(true)
    }
  }, [showAutomation])
  useEffect(() => {
    typeContentAutomateSlice && setTypeContentAutomate(typeContentAutomateSlice)
    selectedAutomationDataSlice && setSelectedAutomationData(selectedAutomationDataSlice)
  }, [typeContentAutomateSlice, selectedAutomationDataSlice,])

  useEffect(() => {
    roleAutomateSlice && setRoleAutomate(roleAutomateSlice)
  }, [roleAutomateSlice])

  useEffect(() => {
    selectedAutomateToDeleteSlice && setSelectedAutomateToDelete(selectedAutomateToDeleteSlice)
  }, [selectedAutomateToDeleteSlice])

  useLayoutEffect(() => {

    if (showModal == 'automate') {
      setTypeContentAutomate('workflow')
    }

    if (showModal == 'floatingMenu' && buttonRef.current) {

      const rect = buttonRef.current.getBoundingClientRect();
      setCoords({ top: rect.bottom, left: rect.left, width: rect.width, right: rect.right });
    }
  }, [showModal, isOpen]);

  useEffect(() => {
    const handleClickOutsideWorkspace = (event) => {
      if (!isWorkspaceSectionOpen) return;
      const clickedInsideSection = workspaceSectionRef.current && workspaceSectionRef.current.contains(event.target);
      const clickedOnImage = workspaceImageRef.current && workspaceImageRef.current.contains(event.target);
      if (!clickedInsideSection && !clickedOnImage) {
        setIsWorkspaceSectionOpen(false);
      }
    };

    const handleEscWorkspace = (event) => {
      if (event.key === 'Escape' && isWorkspaceSectionOpen) {
        setIsWorkspaceSectionOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutsideWorkspace);
    document.addEventListener('keydown', handleEscWorkspace);
    return () => {
      document.removeEventListener('mousedown', handleClickOutsideWorkspace);
      document.removeEventListener('keydown', handleEscWorkspace);
    };
  }, [isWorkspaceSectionOpen]);

  const handleCloseNewClient = () => {
    setHideAutomate(false);
    window.history.pushState({}, "", `${window.location.pathname}`);

    setTimeout(() => {
      setTypeContentAutomate(false);
      setIsAnimating(false);
    }, 300);
    navigate({
      pathname: location.pathname,
      search: '',
    }, { replace: true });
  };
  const handleCloseSetting = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setIsAnimating(false);
    }, 300);
  };
  const [clickCount, setClickCount] = useState(0);
  const [clickTimer, setClickTimer] = useState(null);

  const handleProfileClick = () => {
    setClickCount((prev) => prev + 1);

    if (clickTimer) {
      clearTimeout(clickTimer);
    }

    const timer = setTimeout(() => {
      if (clickCount === 0) {
        if (showModal !== 'profileSetting') {
          dispatch(setShowModal('profileSetting'));
        } else {
          dispatch(setShowModal(false));
        }
      } else {
        navigate("/admin/home");
      }
      setClickCount(0);
    }, 300);

    setClickTimer(timer);
  };
  const [GlobalSearchValidate, setGlobalSearchValidate] = useState(false);
  const handleClickRole = (e) => {
    e.stopPropagation();

    if (user.role == "superadmin" || user.role == "admin") {
      navigate("/admin/accounts");
    } else {
      navigate("/admin/home");
    }
  };

  useEffect(() => {
    const checkBillingStatusFn = async () => {
      const billingResponse = await dispatch(checkBillingStatus({ email: user?.email, sendEmail: false }));
      dispatch(setBillingStatus(billingResponse.payload.billingStatus))

    }
    checkBillingStatusFn();
  }, [])


  const openModalAutomate = () => {
    const uuid = uuidv4();
    const params = new URLSearchParams(location.search);
    uuid ? params.set("automation", uuid) : params.delete("automation");

    navigate({
      pathname: location.pathname,
      search: params.toString() ? `?${params.toString()}` : "",
    });


    dispatch(setShowModal('automate'))
    handleShowContentAutomate("workflow", {
      labels: [
        {
          name: "",
          conditions: [
            {
              title: "",
              description: "",
            },
          ],
          newCondition: {
            title: "",
            description: "",
          },
          filters: [
            {
              id: Date.now(),
              conditionCurrency: {
                title: "",
                description: "",
              },
              conditionOperator: "CONTAINS",
              conditionValue: "",
              type: "Condition",
            },
          ],
        },
      ],

    })
    dispatch(setRoleAutomateSlice("workflow"))
    dispatch(setIsEditingAutomation('setting'))
  };

  const closeModalAutomate = () => {
    setTypeContentAutomate("");
    setIsModalAutomate(false);
  };

  const [configuration, setConfiguration] = useState({
    type: "Gmail",
    folderLocation: "/Inicio/",
    includeAllRemitents: true,
    subjectExactMatch: true,
    bodyExactMatch: true,
    attachmentExactMatch: true,
    selectedTypes: [],
    addedRemitents: [],
    subjectKeyWords: [],
    bodyKeyWords: [],
    emailConnectionData: [],
    selectedEmailConnection: "",
    fileName: "",
    tags: "",
    notificateAfterExport: false,
    notificateGmail: false,
    notificateWhatsApp: false,
    gmailTo: "",
    gmailSubject: "",
    gmailBody: "",
    whatsAppToNotificate: "",
    whatsAppMessage: "",
    totalAmount: {
      currency: "USD",
      min: 0,
      max: 0,
    },
    labels: {
      name: "",
      conditions: [
        {
          title: "",
          description: "",
        },
      ],
      newCondition: {
        title: "",
        description: "",
      },
      filters: [
        {
          id: Date.now(),
          conditionCurrency: {
            title: "",
            description: "",
          },
          conditionOperator: "CONTAINS",
          conditionValue: "",
          type: "Condition",
        },
      ],
    },
    inputType: true,

    labels: null,
    filesExactMatch: false,
    phoneListNotificate: [],
    showContentSelectInfoToProcess: null,
    showContentImport: null,
    showContentExport: null,
    shotContentNotification: null,
    emailListColab: [],
    showContent: {
      info1: false,
      info2: false,
      info3: false,
      info4: false,
      info5: false,
      info6: false,
      info7: false,
      info8: false,
      info9: true,
    },
    actionFrequency: null,

  })
  useEffect(() => {
    setConfiguration((prev) => ({
      ...prev,
      type: typeContentAutomate,
    }));

    dispatch(setConfigurationData({
      ...configuration,
      type: typeContentAutomate,
    }))
  }, [typeContentAutomate])




  const [selectedLocationNew, setSelectedLocationNew] = useState(
    user?.selectedWorkspace + "/"
  );
  const [menuOpen, setMenuOpen] = useState(false);

  const [isLoading, setIsLoading] = useState(false);


  const {
    presetColors,
    updatePresetColors: setPresetColors,
    secondaryColor,
  } = useColors();


  const [corporativeTitle, setCorporativeTitle] = useState("");
  const [corporativeMessage, setCorporativeMessage] = useState("");
  const [logout, setLogout] = useState(false);
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [showAddPayMethodPopup, setShowAddPayMethodPopup] = useState(false);
  useEffect(() => {
    if (logout) {
      localStorage.clear();
      navigate("/login");
    }
  }, [logout]);

  const handleLogOut = () => {
    dispatch(setShowModal('logout'))
    setCorporativeTitle(t("logout"));
    setCorporativeMessage(t("areYouSureLogout"));
  };


  useEffect(() => {

    if (showNotification.id) {
      setTimeout(function () {
        dispatch(setNotification({}));
      }, 5000);
    }
  }, [showNotification]);


  const [existCreateFolder, setExistCreateFolder] = useState(false);


  const [selectedAutomateToDelete, setSelectedAutomateToDelete] =
    useState(null);




  const [voiceChat, setVoiceChat] = useState(false);
  const [finalTranscript, setFinalTranscript] = useState("");
  const [countdownNumber, setCountdownNumber] = useState(null);
  const finalTranscriptRef = useRef("");
  const countdownNumberRef = useRef(5);

  // Toggle html classes for thinking/incognite depending on voice chat state
  useEffect(() => {
    const html = document.documentElement;

    if (voiceChat) {
      html.classList.add('isThinking');
      html.classList.remove('isIncognite');
    } else {
      html.classList.remove('isThinking');
      const isIncognite = localStorage.getItem('isIncognite') === 'true';
      if (isIncognite) {
        html.classList.add('isIncognite');
      } else {
        html.classList.remove('isIncognite');
      }
    }

    return () => {
      // Ensure cleanup on unmount or before next update
      html.classList.remove('isThinking');
      const isIncognite = localStorage.getItem('isIncognite') === 'true';
      if (isIncognite) {
        html.classList.add('isIncognite');
      } else {
        html.classList.remove('isIncognite');
      }
    };
  }, [voiceChat]);

  const { agentId, chatId } = useParams();


  useEffect(() => {
    if (agentId) {
      dispatch(
        getAgentById({
          idSelectedAgent: agentId,
        })
      );
    }

  }, [agentId]);


  const recognitionRef = useRef(null);
  const countdownRef = useRef(null);

  useEffect(() => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "es-ES";
    recognition.interimResults = true;
    recognition.continuous = true;

    recognition.onresult = (event) => {
      let interimTranscript = "";
      let final = "";
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }
      if (final) {
        setFinalTranscript((prev) => {
          const updated = prev + final;
          finalTranscriptRef.current = updated;
          return updated;
        });

      }

    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
    };

    recognition.onend = () => {
      sendTranscriptIfReady();
    };

    recognitionRef.current = recognition;

    if (selectedAgent?._id) {
      sendTranscriptIfReady()
    }

    return () => {
      recognition.stop();

    };

  }, [selectedAgent]);

  const sendTranscriptIfReady = () => {

    const transcript = finalTranscriptRef.current.trim();

    if (!transcript) {
      return
    }

    if (selectedAgent && selectedAgent?._id) {
      const navigationState = {
        rowId: transcript,
        selectedAgentState: selectedAgent,
      };

      navigate(`/admin/chat/${selectedAgent._id}`, {
        state: navigationState,
      });
      setFinalTranscript("");
      finalTranscriptRef.current = "";
    } else {
      dispatch(setShowModal('selectAgent'))
    }
  };


  const startCountdown = () => {
    if (countdownRef.current) return;
    setCountdownNumber(5);

    countdownRef.current = setInterval(() => {
      setCountdownNumber((prev) => {
        if (prev === 1) {
          clearInterval(countdownRef.current);
          countdownRef.current = null;
          setCountdownNumber(null);
          stopRecordingAndSend();
          return null;
        }


        return prev - 1;
      });
    }, 1000);

  };



  const stopRecordingAndSend = () => {
    if (voiceChat) {
      recognitionRef.current?.stop();
      setVoiceChat(false);
    }
  };



  const cancelCountdown = () => {
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
    setCountdownNumber(null);
  };
  const handleClick = (e) => {
    e.preventDefault();

    cancelCountdown();

    if (!voiceChat) {
      setFinalTranscript("");
      setVoiceChat(true);
      recognitionRef.current?.start();
    } else {
      stopRecordingAndSend();
    }
  };

  const handleDelete = async () => {
    const res = await dispatch(
      deleteAutomation({
        automationId: selectedAutomateToDelete._id,
      })
    );
    return res;
  };

  const [userData, setUserData] = useState();
  const [initialUserData, setInitialUserData] = useState(null);

  const onToggleTheme = async (theme) => {
    try {
      dispatch(setTheme(theme));
      localStorage.setItem('theme', theme);
      const data = await dispatch(createVariable({ variableData: { type: "theme", title: "theme", description: theme } }));
    } catch (e) {
      console.error("Error setting theme:", e);
    }
  }


  useEffect(() => {
    if (user) {
      const newUserData = {
        nombre: user?.nombre || "",
        email: user?.email || "",
        profileImage: user?.profileImage || "",
        password: user?.password || "",
        phone: user?.phone || "",
        profileImage: user?.profileImage || "",
        countryCode: user?.countryCode || "+34",
        areaCode: user?.areaCode || "+34",
        country: user?.country || "",
        payMethod: user?.payMethod || [],
        plan: user?.plan || "Free",
        userDomain: user?.userDomain || "",
        corporativeLogos: user?.corporativeLogos || [],
        signatureImages: user?.signatureImages || [],
        selectedSignatureImage: user?.selectedSignatureImage || "",
        selectedCorporativeLogo: user?.selectedCorporativeLogo || "",
        fiscalNumber: user?.fiscalNumber || "",
        currency: user?.currency || "EUR",
        maxAccount: user?.maxAccount || 0,
        typePlan: user?.typePlan || 0,
        lastPayment: user?.lastPayment || 0,
        language: user?.language || "Español",
        selectedCurrency: user?.selectedCurrency || "Español",
        tokenGPT: user?.tokenGPT || "",
        billingDetails: user?.billingDetails || "",
        speechVoice: user?.speechVoice || "",
        speechLenguage: user?.speechLenguage || ""
      };
      setUserData(newUserData);
      setInitialUserData(newUserData);
    }
  }, [user]);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const categoryRef = useRef(null);
  const profileIconRef = useRef(null);
  const stored = localStorage.getItem('messageChatView');
  const [lastSentMessage, setLastSentMessage] = useState([]);

  const handleSendMessage = async (message) => {
    const messageObject = {
      text: message.trim(),
    };
    dispatch(saveSearchHistory(message))

    if (selectedAgent?._id) {
      const navigationState = {
        rowId: messageObject.text,
        selectedAgentState: selectedAgent,
      };

      navigate(`/admin/chat/${selectedAgent._id}`, {
        state: navigationState,
      });

      setFinalTranscript("");
      finalTranscriptRef.current = "";
      dispatch(setGlobalSearch(""));
      setIsFocus(false);

      setIsMenuOpen2(false)
    } else {
      setIsMenuOpen2(false)
      setIsFocus(false);
      dispatch(setShowModal('selectAgent'));
    }
  };
  useEffect(() => {
    if (showModal === 'profileSetting') {
      setIsMenuOpen(true);
    } else {
      setIsMenuOpen(false);
    }


  }, [showModal]);


  const menuItems = [
    {
      icon: <DashboardBlackIcon />,
      text: t("dashboard"),
      action: () => {
        navigate("/admin/home");
      },
      shortCut: "Alt + H",

    },
    {
      icon: <SettingBlackIcon />,
      text: t("setting"),
      action: () => {
        dispatch(setShowModal('settings'))

        let basePath = location.pathname;
        basePath = basePath.replace(/\/settings\/[^\/]+/, "");
        basePath = basePath.replace(/\/$/, "");
        const newPath = `${basePath}/settings/general`;
        navigate(newPath);
      },
      shortCut: "Alt + S",
    },

    {
      icon: <GptsBlackIcon />,
      text: 'Modo Avión',
      action: () => {
        navigate(`/admin/s`, {
          state: { backgroundLocation: location },
        })
      },
      shortCut: "Alt + B",
    },
    {
      icon: <StarPlus />,
      text: t("upgradePlan"),
      action: () => {
        dispatch(setShowModal('plus'))
      },
      className: styles.upgradePlan,
    },
    theme === "dark"
      ? {
        icon: <MdLightMode size={18} />,
        text: t("lightMode"),
        action: () => onToggleTheme("light"),
        shortCut: "Alt + J",
      }
      : {
        icon: <LunaDarkMode size={18} />,
        text: t("darkMode"),
        action: () => onToggleTheme("dark"),
        shortCut: "Alt + J",
      },
    {
      icon: <LogoutBlackIcon style={{ marginLeft: "4px" }} />,
      text: t("LogOut"),
      action: () => {
        handleLogOut()
      },
    },
  ];


  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Alt') {

        e.preventDefault();
        dispatch(setShowModal('profileSetting'));

        return;
      }

      if (e.shiftKey) {
        if (e.key.toLowerCase() == "/") {
          e.preventDefault();
          e.stopPropagation();
          globalSearchRef.current.focus()
          setIsFocus(true)

        }
      }

      if (e.altKey) {
        switch (e.key.toLowerCase()) {
          case 's':
            e.preventDefault();
            menuItems.find(item => item.shortCut === "Alt + S")?.action();
            dispatch(setShowModal(false))

            break;
          case 'h':
            e.preventDefault();
            menuItems.find(item => item.shortCut === "Alt + H")?.action();
            dispatch(setShowModal(false))

            break;
          case 'o':
            e.preventDefault();
            menuItems.find(item => item.shortCut === "Alt + B")?.action();
            dispatch(setShowModal(false))

            break;
          case 'j':
            e.preventDefault();
            menuItems.find(item => item.shortCut === "Alt + J")?.action();

            break;
        }
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === 'Alt') {
        if (showModal == "profileSetting") dispatch(setShowModal(false))
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    document.addEventListener('keyup', handleKeyUp);

    return () => {
      document.removeEventListener('keydown', handleKeyPress);
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, [showModal, dispatch]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Control') {
        dispatch(setShowModal('floatingMenu'))
        return;
      }

      if (e.ctrlKey) {
        switch (e.key.toLowerCase()) {
          case 'a':
            e.preventDefault();
            setModalOpen(true)

            break;
          case 'c':
            e.preventDefault();
            setModalOpen(true)

            break;
          case 'd':
            e.preventDefault();
            setModalOpen(true)

            break;
        }

      }
    };


    const handleKeyUp = (e) => {

      if (e.key === 'Control') {
        if (showModal == "floatingMenu") {
          dispatch(setShowModal(false))
        }
      }

    };

    document.addEventListener('keydown', handleKeyPress);
    document.addEventListener('keyup', handleKeyUp);

    return () => {
      document.removeEventListener('keydown', handleKeyPress);
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, [modalOpen, showModal, dispatch]);


  const [isOpenNews, setIsOpenNews] = useState(() => {
  return localStorage.getItem('isOpenNews') !== 'false';
  });

  useEffect(() => {
  console.log('[NavbarAdmin] isOpenNews ->', isOpenNews);
}, [isOpenNews]);

  useEffect(() => {
  localStorage.setItem('isOpenNews', isOpenNews ? 'true' : 'false');
  }, [isOpenNews]);



  const [searchTerm, setSearchTerm] = useState("");
  const [isFocus, setIsFocus] = useState(false);

  const handleSearchHistorial = async () => {
    const resp = await dispatch(SearchHistoryInput())
    setLastSentMessage(resp?.payload);
  }
  useEffect(() => {
    handleSearchHistorial()
  }, [])
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        globalSearchRef.current &&
        menuRef.current &&
        categoryRef.current &&
        !globalSearchRef.current.contains(event.target) &&
        !menuRef.current.contains(event.target) &&
        !categoryRef.current.contains(event.target)
      ) {

        setIsFocus(false);
        setIsMenuOpen2(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  const filteredMenuOptions = menuOptions.filter((item) => {
    if (!searchTerm.trim()) return true;

    const searchLower = searchTerm.toLowerCase();
    return (
      item.title.toLowerCase().includes(searchLower) ||
      item.description.toLowerCase().includes(searchLower)
    );
  });

  useEffect(() => {
    if (selectedCurrency != user?.selectedCurrency) {
      setUserData((prev) => ({
        ...prev,
        selectedCurrency: selectedCurrency,
      }));

      dispatch(updateAccount({
        data: {
          ...userData,
          selectedCurrency: selectedCurrency,
        },
      }));
    }
  }, [selectedCurrency])


  const [selected, setSelected] = useState(1)

  useEffect(() => {

    if (tables.length == 0) {
      let res;
      let tables = [];
      const fn = async () => {
        res = await dispatch(getTables())

        if (res.payload?.tables) {
          tables = res.payload.tables;
        }
        if (tables.length > 0) {
          for (let table of tables) {
            const res = await dispatch(getTableDataFiltered({ tableId: table._id }));
          }
        }
      }
      fn()
    }
  }, [])

  useEffect(() => {
    let res;
    let tables = [];

    const fn = async () => {
      res = await dispatch(getTables())

      if (res.payload?.tables) {
        tables = res.payload.tables;
      }
      if (tables.length > 0) {
        for (let table of tables) {
          // const res = await dispatch(getTableDataFiltered({ tableId: table._id, search: globalSearch, father: "navbarAdmin" }));
        }
      }
    }

    fn()

  }, [globalSearch, workspaceSelected])
  const clickTimeout = useRef(null);

  const getCurrentSection = () => {
    const pathSegments = location.pathname.split('/');
    const adminIndex = pathSegments.findIndex(segment => segment === 'admin');

    if (adminIndex !== -1 && adminIndex + 1 < pathSegments.length) {
      return pathSegments[adminIndex + 1];
    }

    return null;
  };

  useEffect(() => {
    setSelectedLocationNew(workspaceSelected?._id + "/")
  }, [workspaceSelected])

  const saveParameter = async (parameter) => {
    await dispatch(createVariable({ variableData: { category: "global", title: parameter.name, type: "global", variables: [parameter] } }))
  }

  const handleInputChange = (id, field, value) => {
      dispatch(setGlobalInfoBill((prev) => ({
        ...prev,
      localAssets: prev?.localAssets?.map((article) =>
        article.id === id ? { ...article, [field]: value } : article
      ),
    })));
  };

  useEffect(() => {
    if (showModal?.status == "open") {
    setSelectedTags(showModal?.selectedTags)
    setTags(showModal?.tags)
    dispatch(setGlobalSelectedTags(showModal?.selectedTags))
    dispatch(setGlobalTags(showModal?.tags))
    dispatch(setShowModal({...showModal, status: "close"}))

  }

  }, [showModal?.status])

  useEffect(() => {
    if(showModal?.type == 'cleanTags'){
    dispatch(setGlobalSelectedTags([]))
    dispatch(setGlobalTags([]))
    setSelectedTags([])
    setTags([])
    dispatch(setShowModal(false))
  }
  }, [showModal?.type])

  useEffect(() => {
      dispatch(setGlobalSelectedTags(selectedTags))
      dispatch(setGlobalTags(tags))
  }, [tags, selectedTags])

  useEffect(() => {
    dispatch(setLocation(currentSidebarData.name_store))
  }, [currentSidebarData])

  const saveGlobalParameter = async (parameter) => {
    // Validación previa para fórmulas en modo básico
    if(parameter.type === 'formula' && parameter.modeRelationship === 'basic'){
      console.log('Ejecutando validación previa para fórmula en modo básico');
      const validationResult = await dispatch(validateFormulaBasic({ variableData: parameter }));
      console.log('validationResult',validationResult)
      
      // Verificar si la validación falló
      if (validationResult.type === 'variables/validateFormulaBasic/rejected') {
        console.error('Validación de fórmula falló:', validationResult.payload);
        // Mostrar error al usuario y detener completamente la ejecución
        return; // Detiene completamente la ejecución de saveParameter
      }
      
      console.log('Validación de fórmula exitosa, continuando con saveParameter');
    }
    
      const newParameter = {
        ...parameter,
        category: tableView?.variables?.length > 0 ? tableView?.variables[0]?.code : "",
      }
      if (tableView?.variables?.length > 0) {
        await dispatch(createVariable(
          {
            variableData: {
              category: "tableView", title: "tableView",
              type: "tableView",
              variables: [tableView.variables[0], newParameter, ...tableView.variables.slice(1)]
            }
          }))
      }
      else {
        await dispatch(createVariable
          ({
            variableData: {
              category: "tableView", title: "tableView",
              type: "tableView", variables: [newParameter]
            }
          }))
      }
    
    await dispatch(getVariable({ type: 'tableView' }))
    dispatch(setShowModal("newTable"))
  };



  return (
    <>
      <div
          className={styles.NavbarNews}
          style={{
            position: 'sticky',
            top: 0,
            display: isOpenNews ? 'block' : 'none',
          }}
        >
          <NavbarNews />

          <div
            className={styles.close}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsOpenNews(false);
            }}
          >
            <IconClose />
          </div>
        </div>


      {(isHoverMixedTable && isHoverMixedTable?.name == "add") && (
        <TableSkeletonContainer
          mixedTableRef={mixedTableRef}
          isHoverMixedTable={isHoverMixedTable}
          user={user}
        />
      )}
      <div className={`${styles.navbarAdmin}`}
      style={{ overflow: 'visible', isolation: 'isolate' }} >
        <div
          className={`${styles.loading} ${isLoading ? styles.active : ""}`}
        />
        <div className={styles.navbarAdminIcons}>
          <a className={styles.noTooltip} href={user ? "/admin/chat" : "/"}>
            {user?.methodPlan || billingStatus === 'failed' ? (
              <div className={styles.name}>
                <FacturaGPTSVG />
                <span>
                  {variant == 'Factura' || billingStatus === 'failed' ? variant : variant?.slice(0, -3) || 'Factura'}
                  <strong>Gpt</strong>
                </span>
              </div>
            ) : (
              <div className={styles.workspaceContainer}>
                <div
                  className={styles.workspaceImage}
                  ref={workspaceImageRef}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsWorkspaceSectionOpen(true);
                  }}
                >
                  <img src={workspaceSelected?.image || IconWorkspace} alt="" />
                  <label>
                    <IconOpenWorkspace />
                  </label>
                </div>
                <b>
                  {workspaceSelected?.title || (
                    <span>
                      {variant == 'Factura' || billingStatus === 'failed' ? variant : variant?.slice(0, -3) || 'Factura'}
                      <strong>
                        GPT
                      </strong>
                    </span>
                  )}

                </b>
                <IconStar />

                {isWorkspaceSectionOpen && (
                  <div
                    className={styles.workspaceSection}
                    ref={workspaceSectionRef}
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  >
                    <h4 className={styles.sectionTitle}>Switch Workspace</h4>
                    <div className={styles.workspaceList}>

                      {workspaces && workspaces.length > 0 ? [...workspaces]
                        .sort((a, b) =>
                          a._id === selectedWorkspaceId
                            ? -1
                            : b._id === selectedWorkspaceId
                              ? 1
                              : 0
                        ).map((workspace) => (
                          <div
                            className={`${styles.workspaceItem} ${selectedWorkspaceId === workspace._id ? styles.selected : ''}`}
                            onClick={(e) => {
                              e.preventDefault()
                              e.stopPropagation()
                              if (workspace?.currentMember?.status !== "pending") {
                                handleSaveUpgrade(workspace, workspace._id)
                              }
                            }
                              // workspace?.currentMember?.status !== "pending" &&
                            }
                          >
                            {/* {JSON.stringify(workspace.image)} */}
                            <div className={styles.workspaceIcon}>
                              <img src={workspace?.image || IconWorkspace} alt="" />
                            </div>
                            <div className={styles.workspaceInfo}>
                              <span className={styles.workspaceName}>{workspace.title || t('workspaceName')}</span>
                              <span className={styles.workspaceRole}>{workspace?.currentMember?.role?.title || workspace?.currentMember?.role?.type}</span>
                            </div>
                            {selectedWorkspaceId === workspace._id && (
                              <div className={styles.checkmark}>
                                <IconVerify />
                              </div>
                            )}
                          </div>
                        )) : (
                        <div className={styles.SkeletonScreenContainer}>
                          <SkeletonScreen
                            labelText={t("workspacesNotFound")}
                            helperText={t("workspacesListedHere")}
                            showInput={true}
                            enableLabelClick={false}
                          />
                        </div>)}
                      {billingStatus !== 'failed' && (
                        <div
                          className={styles.newWorkspaceItem}
                          // onClick={newWorkspace}
                          onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            const pathname = location.pathname.replace(/\/settings\/[^\/]+/, '') + '/settings/newWorkspace'
                            navigate(pathname)
                          }}
                        >

                          <div className={styles.workspaceIcon}>+</div>
                          <span
                            className={styles.workspaceName}

                          >
                            {t('newWorkspace')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </a>
          <div
            onClick={() => setMenuOpen(true)}
            className={styles.MenuMobileIcon}
          >
            <MenuMobileIcon />
          </div>
        </div>

        <div ref={menuRef} className={styles.NavarSearchExpand}>
          <HelpPopup helpId="2-1-1-1">
            <div className={`${styles.NavarSearchExpandInput} ${isFocus ? styles.isFocus : ''}`}>
              <IconSearch />
              <input ref={globalSearchRef}
                type="text"
                value={globalSearch}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  dispatch(setGlobalSearch(e.target.value))
                  handleSearchHistorial()
                }}
                placeholder={`Buscar documentos, contactos, activos y otras tablas`}
                onFocus={() => setIsFocus(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setGlobalSearchValidate(true)
                    e.preventDefault();
                    const query = globalSearch.trim();
                    if (query) {
                      handleSendMessage(e.target.value);
                    }
                  }
                }}
                onClick={() => setIsMenuOpen2(true)}
                autoComplete="off"
              />
              <div>
                /
              </div>
            </div>
          </HelpPopup>
          {(lastSentMessage || globalSearch.length > 0) && (isFocus || isMenuOpen2) && (
            <div className={styles.NavarSearchExpandList}>
              <div ref={categoryRef} className={styles.headerPopup}>
                <div id="typeContact" className={`${styles.typeContact}`}
                  style={{
                    padding: 0,
                    width: 'auto'
                  }}>

                  <div >
                    <button
                      className={`${styles.categoryButton} ${selected == 1 && styles.selected}`}
                      onClick={() => {
                        setSelected(1)
                      }}
                      type="button"
                    >
                      {t('allSingular')}
                      {selected == 1 && <span>{(assetsTable.length + contactsTable.length + docsTable.length + filteredMenuOptions.length + tablesFiltered.length) || 0}</span>}
                    </button>
                  </div>
                  <div >
                    <button
                      className={`${styles.categoryButton} ${selected == 2 && styles.selected}`}
                      onClick={() => {
                        setSelected(2)
                      }}
                      type="button"
                    >
                      {t('assets')}
                      {selected == 2 && <span>{assetsTable.length || 0}</span>}
                    </button>
                  </div >
                  <div >
                    <button
                      className={`${styles.categoryButton} ${selected == 3 && styles.selected}`}
                      onClick={() => {
                        setSelected(3)
                      }}
                      type="button"
                    >
                      {t('contacts')}
                      {selected == 3 && <span>{contactsTable.length || 0}</span>}
                    </button>
                  </div>
                  <div >
                    <button
                      className={`${styles.categoryButton} ${selected == 4 && styles.selected}`}
                      onClick={() => {
                        setSelected(4)
                      }}
                      type="button"
                    >
                      {t('otherTables')}
                      {selected == 4 && <span>{tablesFiltered.length || 0}</span>}
                    </button>
                  </div>
                </div>
              </div>

              {(selected == 1 && (globalSearch.length > 0 || (lastSentMessage && lastSentMessage.length > 0))) && (
                <ul key="suggested-messages">
                  <h4>{t('suggested')}</h4>

                  {lastSentMessage.length > 0 ? (
                    lastSentMessage.toReversed().map((msg, index) => (
                      <li
                        className={`${styles.NavarSearchExpandItem} ${styles.searchItem}`}
                        key="last-sent-message"
                      >
                        <div
                          className={styles.NavarSearchExpandItemContent}
                          onClick={(e) => {

                            setGlobalSearchValidate(true)
                            e.preventDefault();
                            handleSendMessage(msg.data);
                          }}
                          role="button"
                          tabIndex={0}
                        >
                          <div className={styles.NavarSearchExpandItemIcon}>
                            <IconSearch />
                          </div>
                          <div
                            className={styles.NavarSearchExpandItemContentText}
                            style={{ alignItems: 'baseline' }}
                          >
                            <p className={styles.NavarSearchExpandItemContentTextDescription}>
                              {msg.data}
                            </p>
                          </div>
                        </div>
                      </li>

                    ))
                  ) : (
                    <p>No hay mensajes.</p>
                  )}
                </ul>
              )}
              {assetsTable.length > 0 && (selected == 1 || selected == 2) && (
                <ul>
                  <h4>{t('assets')}</h4>
                  {assetsTable.map((item, index) => (
                    <li
                      key={index}
                      className={styles.NavarSearchExpandItem}
                    >
                      <div className={styles.NavarSearchExpandItemContent}
                        onClick={() => {
                          dispatch(setFatherNewAsset(getCurrentSection()))
                          navigate(`/admin/assets/${item._id}`, { state: { backgroundLocation: location } });
                          dispatch(setGlobalSearch(""))
                        }}
                      >
                        <div className={`${styles.NavarSearchExpandItemIcon}`} >
                          <ProfileModalTemplate
                            type={'navbarAdmin'}
                            image={item.image}
                            // handleContactData={console.log("")}
                            id={item._id}
                            sticky={true}
                            customStyle={{
                              width: "50px",
                              height: "50px",
                              borderRadius: "8px"
                            }}
                          />
                        </div>
                        <div className={styles.NavarSearchExpandItemContentText}>
                          <b className={styles.NavarSearchExpandItemContentTextTitle}>
                            {item.name || t('asset')}
                          </b>
                          <p className={styles.NavarSearchExpandItemContentTextDescription}>
                            {item.description || t('description')}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              {contactsTable.length > 0 && (selected == 1 || selected == 3) && (
                <ul>
                  <h4>{t('contacts')}</h4>
                  {contactsTable.map((item, index) => (
                    <li
                      key={index}
                      className={styles.NavarSearchExpandItem}
                    >
                      <div className={styles.NavarSearchExpandItemContent} onClick={() => {
                        dispatch(setFatherNewContact(getCurrentSection()))
                        navigate(`/admin/contacts/${item._id}`, { state: { backgroundLocation: location } });
                        dispatch(setGlobalSearch(""))
                      }}>
                        <div className={`${styles.NavarSearchExpandItemIcon} ${styles.darkColor}`}>
                          <ProfileModalTemplate
                            type={'navbarAdmin'}
                            image={item.image}
                            // handleContactData={console.log("")}
                            id={item._id}
                            sticky={true}
                            customStyle={{
                              width: "50px",
                              height: "50px",
                              borderRadius: "100%"
                            }}
                          />
                          {item.image}
                        </div>
                        <div className={styles.NavarSearchExpandItemContentText}>
                          <b className={styles.NavarSearchExpandItemContentTextTitle}>
                            {item.contactName}
                          </b>
                          <p className={styles.NavarSearchExpandItemContentTextDescription}>
                            {item.typeContact || t('typeContact')}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              {docsTable.length > 0 && (selected == 1) && (
                <ul>
                  <h4>{t('documents')}</h4>
                  {docsTable.map((item, index) => (
                    <li
                      key={index}
                      className={styles.NavarSearchExpandItem}
                    >
                      <div className={styles.NavarSearchExpandItemContent} onClick={() => {
                        dispatch(setFatherNewBill(getCurrentSection()))
                        navigate(`/admin/docs/${undefined}/${item._id}`);
                        dispatch(setGlobalSearch(""))
                      }}>
                        <div className={styles.NavarSearchExpandItemIcon}>
                          {item.icon}
                        </div>
                        <div className={styles.NavarSearchExpandItemContentText}>
                          <b className={styles.NavarSearchExpandItemContentTextTitle}>
                            {item.documentTitle}
                          </b>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              {tablesFiltered.length > 0 && (selected == 1 || selected == 4) && (
                <ul>
                  <h4>{t('otherTables')}</h4>
                  {tablesFiltered.map((item, index) => (
                    <li
                      key={index}
                      className={styles.NavarSearchExpandItem}
                    >
                      <div className={styles.NavarSearchExpandItemContent} onClick={() => {
                        navigate(`/admin/tables/${item._id}`);
                        dispatch(setGlobalSearch(""))
                      }}>
                        <div className={styles.NavarSearchExpandItemIcon}>
                          {item.icon}
                        </div>
                        <div className={styles.NavarSearchExpandItemContentText}>
                          <b className={styles.NavarSearchExpandItemContentTextTitle}>
                            {item.name}
                          </b>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              {filteredMenuOptions.length > 0 && selected == 1 && (
                <ul>
                  <h4>{t('quickAccess')}</h4>
                  {filteredMenuOptions.map((item, index) => (
                    <li
                      key={index}
                      className={styles.NavarSearchExpandItem}
                    >
                      <div className={styles.NavarSearchExpandItemContent}>
                        <div className={styles.NavarSearchExpandItemIcon}>
                          {item.icon}
                        </div>
                        <div className={styles.NavarSearchExpandItemContentText}>
                          <b className={styles.NavarSearchExpandItemContentTextTitle}>
                            {item.title}
                          </b>
                          <p className={styles.NavarSearchExpandItemContentTextDescription}>
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              {((selected == 1 && (assetsTable.length == 0 && contactsTable.length == 0 && docsTable.length == 0 && filteredMenuOptions.length == 0)) ||
                (selected == 2 && assetsTable.length == 0) || (selected == 3 && contactsTable.length == 0) || (selected == 4 && docsTable.length == 0))
                &&
                <ul>
                  <li className={styles.NavarSearchExpandItem}>
                    <div className={styles.NavarSearchExpandItemContent}>
                      <div className={styles.NavarSearchExpandItemContentText}>
                        <p className={styles.NavarSearchExpandItemContentTextDescription}>
                          No se han encontrado coincidencias
                        </p>
                      </div>
                    </div>
                  </li>
                </ul>}
            </div>
          )}
        </div>


        {(user?.payMethod?.length == 0 || !user?.payMethod) || user.statusLastInvoice !== 'succeeded' ? (
          <div className={styles.hiddenTablet}>
            <button
              onClick={() => {
                dispatch(setShowModal('plus'))
              }}
              className={styles.plus}
            >
              {t("buttonGetPlus")} <Star />
            </button>
          </div>
        ) : (
          <></>
        )}

        <div className={styles.hiddenMobile}>
          <div className={styles.profile}>
            <a
              ref={buttonRef}
              data-tooltip={t("deployOptions")}
              onClick={() => dispatch(setShowModal('floatingMenu'))}
              className={`${styles.addIcon} ${isOpen ? styles.active : ""}`}
              style={{ marginBottom: "3px" }}
            >
              <AddPlus />
            </a>
            <HelpPopup helpId="2-2">
              <a
                onClick={() => {
                  setFromPath("chat");
                  navigate({
                    pathname: location.pathname,
                    search: "?open=true"
                  });
                }}
                className={fromPath.includes("chat") ? styles.active : ""}
                data-tooltip={t("chat")}
              >
                <ChatIcon />
              </a>
            </HelpPopup>
            {("webkitSpeechRecognition" in window || "SpeechRecognition" in window) && (
              <a
                href="#!"
                onClick={handleClick}

                onMouseLeave={() => {
                  if (voiceChat) startCountdown();
                }}
                onMouseEnter={cancelCountdown}
                className={voiceChat ? "active" : ""}
                data-tooltip="Voice Chat"
                style={{ cursor: "pointer" }}
              >
                <AudioWaves isRecording={voiceChat} setIsRecording={setVoiceChat} />
                {countdownNumber && <span className={styles.notificationTotal}>{countdownNumber}</span>}
              </a>
            )}
            <HelpPopup helpId="2-22">
              <a
                onClick={() => {
                  setFromPath("news");
                  setIsOpenNews(true);
                }}
                className={fromPath.includes("news") ? styles.active : ""}
                data-tooltip={t("news")}
              >
                <IconNews />
              </a>
            </HelpPopup>

            <HelpPopup helpId="2-23">
              <a
                data-tooltip={t("notifications")}
                className={`${styles.number} 
                  ${fromPath == "notification" ? styles.active : ""}`}
                onClick={() => {
                  navigate({
                    pathname: location.pathname,
                    search: "",
                  }, { replace: true });
                  setFromPath("calendar/schedule");
                }}

              >
                <DotsNotification />
                {numNotification !== 0 && <span>{numNotification}</span>}
                {unseenCount > 0 && <span className={styles.notificationTotal}>{unseenCount >= 100 ? '+99' : unseenCount}</span>}
              </a>
            </HelpPopup>

            <div
              ref={profileIconRef}
              onClick={handleProfileClick}
              className={styles.profileContainer}
            >
              <div className={styles.profileText}>
                {user?.nombre?.length >= 23 && (
                  <p style={{ width: "auto", fontSize: "15px" }}
                    className={styles.pWithTooltip}
                    data-tooltip={user?.nombre}
                    onClick={(e) => e.preventDefault()}>{`${user?.nombre.slice(0, 22)}..`}
                  </p>)}
                {user?.nombre?.length <= 22 && (
                  <p
                    className={styles.pWithTooltip}
                    data-tooltip={user?.nombre}
                    onClick={(e) => e.preventDefault()}>{user?.nombre || t("noFound")}
                  </p>
                )}
                <span
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation()
                    handleClickRole(e)
                  }}
                >
                  {(user?.role === "superadmin" && isWorkBackend) && (
                    <>
                      👑
                    </>
                  )}

                  {user?.role || t("noFound")}
                </span>
              </div>

              <div className={`${styles.profileImageOff} ${true ? styles.active : ''}`}>
                {user?.profileImage && !imageError ? (
                  <img
                    className={styles.profileImage}
                    src={user.profileImage}
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className={styles.initials}>
                    {user?.nombre?.split(" ").map((word) => word[0] || "U").slice(0, 2)}

                    {elapsedTime > 0 && location.pathname !== '/admin/home' && (
                      <span className={`${styles.timeHour} ${isPlaying ? styles.playing : styles.paused}`}>
                        {formatTime(elapsedTime)}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>


          <UserProfileMenuV2
            isOpen={showModal === 'profileSetting'}
            onClose={() => dispatch(setShowModal(false))}
            triggerRef={profileIconRef}
          />
        </div>
      </div>

      {showModal == 'settings' && (
        <ModalBlackBgTemplate
          close={() => {
            dispatch(setShowModal(false))
            const path = location.pathname;

            const cleanedPath = path.replace(/\/settings\/[^\/]+$/, "");

            navigate(cleanedPath);
          }}
          customStyle={{
            maxWidth: "700px",
            width: "100vw",
            height: "62vh",
            minHeight: "62vh",
          }}
        >
          <div className={`${styles.sidebar}`}>
            <GeneralSettings
              setShowSidebar={() => dispatch(setShowModal(false))}
              setDeleteChats={setDeleteChats}
              secondaryColor={secondaryColor}
              setSeeBill={setSeeBill}
              setTypeDelete={setTypeDelete}
              setShowTokenModal={setShowTokenModal}
              setShowAddPayMethodPopup={setShowAddPayMethodPopup}
              currentSetting={currentSetting}
              setEditingCurrency={setEditingCurrency}
              editingCurrency={editingCurrency}
              selectedCurrency={userData?.selectedCurrency || "EUR"}
              setSelectedCurrency={setSelectedCurrency}
              initialUserData={initialUserData}
              setInitialUserData={setInitialUserData}
              setUserData={setUserData}
              userData={userData}
              maxAccount={userData?.maxAccount}
              setShowWorkspace={setShowWorkspace}
              showInviteToWorkspace={showInviteToWorkspace}
              setShowInviteToWorkspace={setShowInviteToWorkspace}
              showWorkspace={showWorkspace}
              configuration={configuration}
              setConfiguration={setConfiguration}
              setNewWorkspace={setNewWorkspace}
              workspaceData={workspaceData}
              setWorkspaceData={setWorkspaceData}
              newWorkspace={newWorkspace}
              presetColors={presetColors}
              setPresetColors={setPresetColors}
              
              setUserToInvite={setUserToInvite}
              userToInvite={userToInvite}
              setShowMergePlan={setShowMergePlan}
            
            />
          </div>
        </ModalBlackBgTemplate>
      )}

      {showMergePlan && (
        <ConfirmationWithPasswordPopup
          setState={setShowMergePlan}
          confirmatedPassword={checkMergedPlan}
          titlePopup={t("mergePlan")}
          descPopup={t("mergePlanDesc")}
          acceptBtn={
            <>
              {t('mergePlan')}
            </>}
        />
      )}

      {showAddPayMethodPopup && (
        <AddPaymethodPopup
          setShowAddPayMethodPopup={setShowAddPayMethodPopup}
        />
      )}

      {showTokenModal && (
        <ModalBlackBgTemplate
          close={() => setShowTokenModal(false)}
          customStyle={{
            maxWidth: "50%",
            minHeight: "60%",
          }}
        >
          <TokenModal setShowTokenModal={setShowTokenModal} />
        </ModalBlackBgTemplate>
      )}



      <MobileAsidebarNavigation
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        fromPath={fromPath}
        setFromPath={setFromPath}
        setShowPlusModal={setShowPlusModal}
        setIsOpen={setIsOpen}
        setShowOptions={setShowOptions}
        setShowSidebar={setShowSidebar}
      />

      {showModal == 'plus' && (
        <UpgradePlanWrapper
          onClose={() => dispatch(setShowModal(false))}
          setShowSelectCurrencyPopup={setEditingCurrency}
          setSelectedCurrency={setSelectedCurrency}
          selectedCurrency={selectedCurrency}
          setSeeHistory={setSeeHistory}
          seeHistory={seeHistory}
          isAnimating={isAnimating}
          setIsAnimating={setIsAnimating}
        />
      )}

      {showModal == 'newTable' && (
        <NewTable />
      )}

      <NewUserInformation />

      {showModal == 'logout' && (
        <CorporativeModalText
          title={corporativeTitle}
          message={corporativeMessage}
          setState={() => dispatch(setShowModal(false))}
          action={true}
          setAction={setLogout}
          father={"logout"}
        />
      )}
      {showModal == 'infoExploreCommunity' && (
        <InfoExploreCommunity
          close={() => dispatch(setShowModal(false))}
        />
      )}

      {showModal == 'deleteChats' && (
        <DeleteChatAgents
          user={user}
          variant={paramModal.variant}
          type={paramModal?.type}
          currentChat={paramModal.currentChat}
          agent={paramModal.agent}
          selectedOption={paramModal.selectedOption}
          idWorkspace={paramModal.idWorkspace}
          action={paramModal.action}
        />
      )}

  {showColorPicker && (
        <ColorPicker
          color={colorPickerProps.color}
          setColor={colorPickerProps.setColor}
          presetColors={colorPickerProps.presetColors}
          setPresetColors={colorPickerProps.setPresetColors}
          setShowColorPicker={() => {
            dispatch(closeColorPicker())
          }}
          selectedFileKey={colorPickerProps.selectedFileKey}
        />
      )}
      {showModal == 'seeHistory' && (
        <div className={styles.seeHistoryContainer}>
          <SeeHistory
            setSeeHistory={setSeeHistory}
            seeHistory={seeHistory}
            isAnimating={isAnimating}
            setIsAnimating={setIsAnimating}
          />
        </div>
      )}

      {showModal == 'changeCurrency' && (
        <SelectCurrencyPopup
          setShowSelectCurrencyPopup={() => dispatch(setShowModal(false))}
          setSelectedCurrency={setSelectedCurrency}
          selectedCurrency={selectedCurrency}
        />
      )}

      {showModal == 'changeCurrency' && (
        <>
          <div
            className={styles.bgCurrency}
            onClick={() => dispatch(setShowModal(false))}
          />
          <div className={styles.newCurrencyPopup}>
            {currenciesOptions.map((currency, subIndex) => {
              const subOption = `${currency.name} (${currency.code}) - ${currency.symbol}`;
              return (
                <div
                  key={subIndex}
                  className={styles.dropdownOption}
                  onClick={async () => {
                    const newCurrency = currency.code;

                    setUserData((prev) => ({
                      ...prev,
                      selectedCurrency: newCurrency,
                    }));

                    await dispatch(updateAccount({
                      data: {
                        ...userData,
                        selectedCurrency: newCurrency,
                      },
                    }));
                  }}

                >
                  {subOption}
                  {userData.selectedCurrency === currency.code && (
                    <BlackCircleChecked />
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {(showModal == 'floatingMenu') && (
        <FloatingMenu
          customStyle={{
            positioin: "absolute",
            top: "0px",
            right: `-${coords.right + coords.width}px`,
            transform: 'translateX(-50%)'
          }}
          ref={popupRef}
          setIsOpen={() => {
            setIsOpen(false)
            dispatch(setShowModal(false))
          }}
          openModalAutomate={openModalAutomate}
          setExistCreateFolder={setExistCreateFolder}
        />
      )}

{showModal == 'categoryDocument' && (
  <CategoryDocument
    onClose={() => dispatch(setShowModal(false))}
    customStyle={{
      positioin: "absolute",
      top: "0px",
      right: `-${coords.right + coords.width}px`,
      transform: 'translateX(-50%)'
    }}
  />
)}

      {showModal == 'deleteAutomate' && (
        <ConfirmationPopup
          onClose={() => setShowDeletePopup(false)}
          message={t("wantToDeleteAutomation")}
          titleMessage={t("deleteAutomation")}
          handleAccept={handleDelete}
          customStyles={{
            // minHeight: "200px",
          }}
          customStylesMessage={{
            textAlign: "center",
          }}
          handleCloseNewClient={handleCloseNewClient}
          openModalAutomate={openModalAutomate}
        />
      )}

      {showModal == 'newTag' && (
        <NewTag setShowNewTagModal={setShowNewTagModal} />
      )}

        {showModal?.type == 'newTag' && (
        <NewTag setShowNewTagModal={() => dispatch(setShowModal({...showModal, type:""}))}
                 setSelectedTags={setSelectedTags}
        selectedTags={showModal?.status == "open" ? showModal?.selectedTags : selectedTags || []}
        setTags={setTags}
        tags={showModal?.status == "open" ? showModal?.tags : tags || []} />
          )}

      {showModal == 'createFolder' && (
        <CreateFolderModal
          onClose={() => dispatch(setShowModal(false))}
          location={selectedLocationNew}
          setShowLocationModal={setShowLocationModal}
          setSelectedLocationNew={setSelectedLocationNew}
          setFatherLocationModal={setFatherLocationModal}
        />
      )}

      {showModal == 'location' && (
        <SelectLocation
          onClose={() => dispatch(setShowModal(false))}
          setSelectedLocationNew={setSelectedLocationNew}
          selectedLocationNew={selectedLocationNew}
          showNewFolder={false}
          setIsLoading={setIsLoading}
          existCreateFolder={existCreateFolder}
          setFatherLocationModal={setFatherLocationModal}
          fatherLocationModal={fatherLocationModal}
        />
      )}



      {typeContentAutomate && canCreateWorkflows && (
        <PanelAutomate
          automationData={selectedAutomationData}
          typeContent={handleShowContentAutomate}
          setIsModalAutomate={setIsModalAutomate}
          close={handleCloseNewClient}
          type={typeContentAutomate}
          isAnimating={isAnimating}
          selectedAgent={selectedAgent}
          showSelectAgent={showSelectAgent}
          setShowSelectAgent={setShowSelectAgent}
          typeVariableModal={typeVariableModal}
          setTypeVariableModal={setTypeVariableModal}
          showVariableListModal={showVariableListModal}
          setShowVariableListModal={setShowVariableListModal}
          showVariableModal={showVariableModal}
          setShowVariableModal={setShowVariableModal}
          setHideAutomate={setHideAutomate}
          setShowModal={setShowModal}
          configuration={configuration}
          setConfiguration={setConfiguration}
          setRoleAutomate={setRoleAutomate}
          roleAutomate={roleAutomate}

          setTypeContentAutomate={setTypeContentAutomate}
          setIsAnimating={setIsAnimating}
        />
      )}

      {showModal == 'seeBill' && (
        <SeeBill
          setSeeBill={() => dispatch(setShowModal(false))}
        />
      )}

      {showModal == 'newContact' && (
        
        <NewContact
          setShowNewContact={() => dispatch(setShowModal(false))}
          newContactProp={showNewContact}
        />
      )}

        {showModal && showModal?.type == 'newContact' && (
        
        <NewContact
          setShowNewContact={() => dispatch(setShowModal(false))}
          newContactProp={showNewContact}
          customStyleOverlay={showModal?.customStyleOverlay}
        />
      )}

      {showModal == 'newAsset' && (
        <NewAsset
          setShowNewAsset={() => dispatch(setShowModal(false))}
          showNewProduct={showNewProduct}
          setShowNewContact={setShowNewContact}
          showNewContact={showNewContact}
        />
      )}

{showModal && showModal?.type == 'newAsset' && (
        <NewAsset
          setShowNewAsset={() => dispatch(setShowModal(false))}
          showNewProduct={showNewProduct}
          setShowNewContact={setShowNewContact}
          showNewContact={showNewContact}
          customStyleOverlay={showModal?.customStyleOverlay}
        />
      )}

      {showModal == 'newBill' && (
        <NewBIll
          setShowNewBill={() => dispatch(setShowModal(false))}
        />
      )}
      {showModal == 'newDocument' && (
        <NewDocument
          setIsOpenSidebar={setIsOpenSidebar}
          setActiveFileExplore={setActiveFileExplore}
          setShowModal={setShowModal}
        />
      )}
      {showModal == 'selectAgent' && (
        <SelectAgentModal
          close={() => dispatch(setShowModal(false))}
          setState={() => dispatch(setShowModal(false))}
          finalTranscript={finalTranscript}
          globalSearch={globalSearch}
          globalSearchValidate={GlobalSearchValidate}
        />
      )}

      {showVariableModal && (
        <CreateParameterPopup
          saveParameter={saveParameter}
          setShowCreateParameter={setShowVariableModal}
          setState={() => { }}
          setInitialParameterType={() => { }}
        />

      )}

         {showModal && showModal?.type == 'createParameter' && (
        <CreateParameterPopup
          saveParameter={ showModal?.father == 'newTable' ? saveGlobalParameter : saveParameter}
          setShowCreateParameter={() => dispatch(setShowModal(false))}
          setState={() => { }}
          setInitialParameterType={() => { }}
        />

      )} 
      {showModal == 'locationNewBill' && (
                  <SelectLocation
                    onClose={() => dispatch(setShowModal(false))}
                    setSelectedLocationNew={(option) => {
                      dispatch(setGlobalInfoBill({
                        ...globalInfoBill,
                        location: option,
                      }));
                    }}
                    selectedLocationNew={globalInfoBill?.location}
                    showNewFolder={false}
                    setIsLoading={setIsLoadingLocationNewBill}
                    existCreateFolder={existCreateFolderNewBill}
                  />
                )}


      {true && (
        <MessageDoc />
      )}



      {showNotification.id && (
        <Notification />
      )}

      {showModal == 'exploreCommunity' && (
        <ExploreCommuniti
          close={() => dispatch(setShowModal(false))}
        />
      )}

{showModal?.type == 'discountQuantity' && (
          <AddDiscount
            setShowDiscountModal={() => dispatch(setShowModal(false))}
            isAnimating={isAnimating}
            setIsAnimating={setIsAnimating}
            // setEditingDiscount={setEditingDiscount}
            setDiscountQuantity={(value) => {
              if (showModal?.father === "newAsset") {
                dispatch(setGlobalDiscountQuantity(value))
              } else {
              handleInputChange(showModal?.selectedAssetLine, showModal?.type, value);
              }
            }}
            fatherSelectedDiscount={showModal?.father === "newAsset" ? showModal?.discountQuantity : globalInfoBill?.localAssets?.find(asset => asset.id === showModal?.selectedAssetLine)?.discountQuantity}
            typeVariable={showModal?.typeVariable}
          />
        )}

{ showModal && showModal?.type == 'taxQuantity' && (
          <AddTax
            setShowTaxModal={() => dispatch(setShowModal(false))}
            isAnimating={isAnimating}
            setIsAnimating={setIsAnimating} 
            setTaxQuantity={(value) => {
              if (showModal?.father === "newAsset") {
                dispatch(setGlobalTaxQuantity(value))
              } else {
              handleInputChange(showModal?.selectedAssetLine, showModal?.type, value);
              }
            }}
            fatherSelectedTax={showModal?.father === "newAsset" ? showModal?.taxQuantity : globalInfoBill?.localAssets?.find(asset => asset.id === showModal?.selectedAssetLine)?.taxQuantity}
          />
        )}

      { showModal && showModal?.type == 'addLocation' && (
        <AddLocation
          setShowLocationModal={() => dispatch(setShowModal(false))}
          isAnimating={isAnimating}
          setIsAnimating={setIsAnimating}
          setLocation={(location) => {
            setCurrentSidebarData(() => ({
               
                name_store: location,
              }))
          }}
          setUserData={(location) => {
            setCurrentSidebarData(location)
          }}
          userData={showModal?.userData}
          setBillingDetails={(billingDetails) => setBillingDetailsLocation(billingDetails)}
          billingDetails={billingDetailsLocation}
          showButtonsOptions={false}
          tableDataMap={tableDataMap || []}
        />
      )}
      { showModal && showModal?.type == 'sendEmail' && (
        <SendEmailModal
          setMailModal={() => dispatch(setShowModal(false))}
          mailModal={showModal?.type == 'sendEmail'}
          isAnimating={isAnimating}
          setIsAnimating={setIsAnimating}
          addressee={showModal.addressee}
        />
      )}
    </>
  );
};


export default NavbarAdmin;














