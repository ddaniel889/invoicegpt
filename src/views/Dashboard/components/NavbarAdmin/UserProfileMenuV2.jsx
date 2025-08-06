import React, { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { shallowEqual, useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { ReactComponent as DashboardBlackIcon } from "../../assets/DashboardBlackIcon.svg";
import { ReactComponent as SettingBlackIcon } from "../../assets/SettingBlackIcon.svg";
import { ReactComponent as LogoutBlackIcon } from "../../assets/LogoutBlackIcon.svg";
import { ReactComponent as LunaDarkMode } from "../../assets/lunaDarkMode.svg";
import { ReactComponent as StarPlus } from "../../assets/starPlus.svg";


import { ReactComponent as IconVerify } from "../../assets/iconVerify.svg";

import { ReactComponent as IconBots } from "../HomeExplorer/assets/icon-bots.svg";
import { ReactComponent as IconExploreCommunity } from "../HomeExplorer/assets/icon-explore-community.svg";
import { IconSettings, IconHelp } from "./icons";
import { MdLightMode } from 'react-icons/md'
import styles from './UserProfileMenuV2.module.css'
import ProfileModalTemplate from '../ProfileModalTemplate/ProfileModalTemplate'
import { updateAccount, createVariable, selectedWorkspaceUserId } from '../../../../actions/user'
import { setShowModal } from '../../../../slices/userSlices'
import { setTheme } from '../../../../slices/themeSlices'
import ImageEmpty from "../../assets/ImageEmpty.svg";
import { setSelectedWorkspaceId } from '../../../../slices/workspaces';
import { getSelectedWorkspace, getWorkspacesByIdAction } from '../../../../actions/workspaces';
import SkeletonScreen from '../SkeletonScreen/SkeletonScreen';

const UserProfileMenuV2 = ({ isOpen, onClose, triggerRef }) => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.user)
  const theme = useSelector((state) => state.theme.theme) || 'light'

  const menuRef = useRef(null)
  const [selectedWorkspace, setSelectedWorkspace] = useState('workspace1')
  const [imageError, setImageError] = useState(false)

  const onToggleTheme = async (theme) => {
    try {
      dispatch(setTheme(theme));
      localStorage.setItem('theme', theme);
      const data = await dispatch(createVariable({ variableData: { type: "theme", title: "theme", description: theme } }));
    } catch (e) {
      console.error("Error setting theme:", e);
    }
  }

  // Workspaces hardcodeados para demo con iconos SVG exactos
  const allWorkspaces = [
    { 
      id: 'workspace1', 
      name: 'Workspace', 
      icon: (
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M25 12.5V11.25C25 10.0875 25 9.5063 24.8723 9.02942C24.5255 7.73534 23.5146 6.72452 22.2206 6.37778C21.7438 6.25 21.1625 6.25 20 6.25" stroke="var(--_10a37f-background)" strokeWidth="3.33" strokeLinejoin="round"/>
          <path d="M25 17.5V18.75C25 19.9125 25 20.4938 24.8723 20.9706C24.5255 22.2646 23.5146 23.2755 22.2206 23.6222C21.7438 23.75 21.1625 23.75 20 23.75" stroke="var(--_10a37f-background)" strokeWidth="3.33" strokeLinejoin="round"/>
          <path d="M12.5 23.75H11.25C8.91346 23.75 7.74519 23.75 6.875 23.2476C6.30493 22.9185 5.83154 22.4451 5.5024 21.875C5 21.0047 5 19.8365 5 17.5" stroke="var(--_10a37f-background)" strokeWidth="3.33" strokeLinejoin="round"/>
          <path d="M12.5 6.25H11.25C8.91346 6.25 7.74519 6.25 6.875 6.7524C6.30493 7.08154 5.83154 7.55492 5.5024 8.125C5 8.99519 5 10.1635 5 12.5" stroke="var(--_10a37f-background)" strokeWidth="3.33" strokeLinejoin="round"/>
          <path d="M12.5 26.25V3.75" stroke="var(--_10a37f-background)" strokeWidth="3.33" strokeLinecap="square" strokeLinejoin="round"/>
        </svg>
      ), 
      role: '+ Rol' 
    },
    { 
      id: 'workspace2', 
      name: 'Workspace', 
      icon: (
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_4319_27097)">
            <rect width="30" height="30" fill="#D5D7DB"/>
            <path fillRule="evenodd" clipRule="evenodd" d="M15 30C23.2843 30 30 23.2843 30 15C30 6.71573 23.2843 0 15 0C6.71573 0 0 6.71573 0 15C0 23.2843 6.71573 30 15 30ZM13.8148 16.8452L10.8518 13.2778L6.70367 18.6111H23.2963L17.9629 11.5L13.8148 16.8452Z" fill="#D5D7DB"/>
            <path d="M10.8518 13.2778L13.8148 16.8452L17.9629 11.5L23.2963 18.6111H6.70367L10.8518 13.2778Z" fill="black"/>
          </g>
          <defs>
            <clipPath id="clip0_4319_27097">
              <rect width="30" height="30" fill="white"/>
            </clipPath>
          </defs>
        </svg>
      ), 
      role: '+ Rol' 
    },
    { 
      id: 'workspace3', 
      name: 'Workspace', 
      icon: (
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_4319_27097)">
            <rect width="30" height="30" fill="#D5D7DB"/>
            <path fillRule="evenodd" clipRule="evenodd" d="M15 30C23.2843 30 30 23.2843 30 15C30 6.71573 23.2843 0 15 0C6.71573 0 0 6.71573 0 15C0 23.2843 6.71573 30 15 30ZM13.8148 16.8452L10.8518 13.2778L6.70367 18.6111H23.2963L17.9629 11.5L13.8148 16.8452Z" fill="#D5D7DB"/>
            <path d="M10.8518 13.2778L13.8148 16.8452L17.9629 11.5L23.2963 18.6111H6.70367L10.8518 13.2778Z" fill="black"/>
          </g>
          <defs>
            <clipPath id="clip0_4319_27097">
              <rect width="30" height="30" fill="white"/>
            </clipPath>
          </defs>
        </svg>
      ), 
      role: '+ Rol' 
    },
    { 
      id: 'workspace4', 
      name: 'Workspace 99', 
      icon: (
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#clip0_4319_27097)">
            <rect width="30" height="30" fill="#D5D7DB"/>
            <path fillRule="evenodd" clipRule="evenodd" d="M15 30C23.2843 30 30 23.2843 30 15C30 6.71573 23.2843 0 15 0C6.71573 0 0 6.71573 0 15C0 23.2843 6.71573 30 15 30ZM13.8148 16.8452L10.8518 13.2778L6.70367 18.6111H23.2963L17.9629 11.5L13.8148 16.8452Z" fill="#D5D7DB"/>
            <path d="M10.8518 13.2778L13.8148 16.8452L17.9629 11.5L23.2963 18.6111H6.70367L10.8518 13.2778Z" fill="black"/>
          </g>
          <defs>
            <clipPath id="clip0_4319_27097">
              <rect width="30" height="30" fill="white"/>
            </clipPath>
          </defs>
        </svg>
      ), 
      role: '+ Rol' 
    },
  ]

  

  // const workspaces = [
  //   ...allWorkspaces.filter(w => w.id === selectedWorkspace),
  //   ...allWorkspaces.filter(w => w.id !== selectedWorkspace)
  // ]


  const allMenuOptions = [
    {
      id: 'bots',
      icon: (
        <svg width="25" height="27" viewBox="0 0 25 27" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 4C10.3431 4 9 5.34315 9 7C9 8.65685 10.3431 10 12 10C13.6569 10 15 8.65685 15 7C15 5.34315 13.6569 4 12 4ZM7 7C7 4.23858 9.23858 2 12 2C14.7614 2 17 4.23858 17 7C17 9.76142 14.7614 12 12 12C9.23858 12 7 9.76142 7 7ZM9.92597 14.2049C10.1345 14.7163 9.889 15.2999 9.3776 15.5084C7.06131 16.453 5.5 18.5813 5.5 20.9999C5.5 21.5522 5.05228 21.9999 4.5 21.9999C3.94772 21.9999 3.5 21.5522 3.5 20.9999C3.5 17.6777 5.641 14.8723 8.6224 13.6565C9.1338 13.448 9.71743 13.6935 9.92597 14.2049Z" fill="var(--_030303-color)"/>
          <g clipPath="url(#clip0_4324_40809)">
            <path d="M23.3558 21.3745L21.3246 21.9287C21.0768 21.9963 20.9528 22.0301 20.8514 22.0973C20.7616 22.1567 20.685 22.2348 20.6265 22.3265C20.5604 22.4301 20.5266 22.5571 20.4592 22.8109L19.9063 24.8907L19.3663 22.8075C19.3005 22.5532 19.2675 22.4261 19.202 22.3221C19.1441 22.23 19.068 22.1515 18.9786 22.0915C18.8776 22.0237 18.7538 21.9891 18.5064 21.9199L16.4787 21.3531L18.5099 20.799C18.7578 20.7314 18.8817 20.6976 18.9831 20.6304C19.0729 20.5709 19.1495 20.4928 19.208 20.4012C19.2741 20.2975 19.3079 20.1706 19.3753 19.9168L19.9282 17.8369L20.4682 19.9202C20.5341 20.1744 20.567 20.3015 20.6325 20.4056C20.6904 20.4976 20.7666 20.5762 20.8559 20.6362C20.957 20.704 21.0807 20.7386 21.3281 20.8078L23.3558 21.3745Z" fill="var(--_030303-color)" stroke="var(--gray-700)" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round"/>
            <g clipPath="url(#clip1_4324_40809)">
              <path d="M15.178 22.1821L14.121 22.4386C13.992 22.4699 13.9276 22.4856 13.8748 22.5167C13.8281 22.5443 13.7882 22.5805 13.7578 22.623C13.7234 22.671 13.7059 22.7298 13.6708 22.8475L13.3834 23.8117L13.1021 22.8457C13.0677 22.7278 13.0506 22.6689 13.0165 22.6207C12.9863 22.578 12.9467 22.5415 12.9001 22.5137C12.8476 22.4822 12.7832 22.4662 12.6544 22.4341L11.5991 22.1709L12.656 21.9144C12.785 21.8831 12.8495 21.8674 12.9023 21.8363C12.949 21.8087 12.9888 21.7725 13.0193 21.73C13.0536 21.682 13.0712 21.6232 13.1062 21.5055L13.3936 20.5413L13.675 21.5073C13.7093 21.6252 13.7265 21.6841 13.7606 21.7323C13.7907 21.775 13.8304 21.8115 13.8769 21.8393C13.9295 21.8708 13.9939 21.8868 14.1226 21.9189L15.178 22.1821Z" fill="var(--_030303-color)" stroke="var(--gray-700)" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round"/>
            </g>
            <g clipPath="url(#clip2_4324_40809)">
              <path d="M18.3169 16.9948L16.8248 17.3494C16.6427 17.3926 16.5516 17.4143 16.4771 17.4573C16.4112 17.4953 16.3549 17.5454 16.312 17.6041C16.2634 17.6705 16.2387 17.7518 16.1892 17.9145L15.7836 19.2473L15.3863 17.912C15.3378 17.749 15.3136 17.6676 15.2654 17.6009C15.2228 17.5419 15.1669 17.4915 15.1012 17.453C15.027 17.4095 14.936 17.3873 14.7542 17.3429L13.2644 16.9791L14.7565 16.6245C14.9386 16.5812 15.0296 16.5596 15.1041 16.5166C15.17 16.4785 15.2263 16.4285 15.2693 16.3697C15.3178 16.3033 15.3426 16.222 15.3921 16.0594L15.7977 14.7265L16.195 16.0619C16.2434 16.2248 16.2677 16.3063 16.3158 16.373C16.3584 16.432 16.4144 16.4824 16.48 16.5209C16.5543 16.5643 16.6452 16.5865 16.827 16.6309L18.3169 16.9948Z" fill="var(--_030303-color)" stroke="var(--gray-700)" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round"/>
            </g>
          </g>
        </svg>
      ),
      text: 'Tus Bots',
      action: () => {
        navigate('/admin/bots')
        onClose()
      }
    },
    {
      id: 'community',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" >
          <path fillRule="evenodd" clipRule="evenodd" d="M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12ZM11.9851 4.00291C11.9933 4.00046 11.9996 4 11.9996 4C11.9996 4 12.0067 4.00046 12.0149 4.00291C12.0256 4.00615 12.047 4.01416 12.079 4.03356C12.2092 4.11248 12.4258 4.32444 12.675 4.77696C12.9161 5.21453 13.1479 5.8046 13.3486 6.53263C13.6852 7.75315 13.9156 9.29169 13.981 11H10.019C10.0844 9.29169 10.3148 7.75315 10.6514 6.53263C10.8521 5.8046 11.0839 5.21453 11.325 4.77696C11.5742 4.32444 11.7908 4.11248 11.921 4.03356C11.953 4.01416 11.9744 4.00615 11.9851 4.00291ZM8.01766 11C8.08396 9.13314 8.33431 7.41167 8.72334 6.00094C8.87366 5.45584 9.04762 4.94639 9.24523 4.48694C6.48462 5.49946 4.43722 7.9901 4.06189 11H8.01766ZM4.06189 13H8.01766C8.09487 15.1737 8.42177 17.1555 8.93 18.6802C9.02641 18.9694 9.13134 19.2483 9.24522 19.5131C6.48461 18.5005 4.43722 16.0099 4.06189 13ZM10.019 13H13.981C13.9045 14.9972 13.6027 16.7574 13.1726 18.0477C12.9206 18.8038 12.6425 19.3436 12.3823 19.6737C12.2545 19.8359 12.1506 19.9225 12.0814 19.9649C12.0485 19.9852 12.0264 19.9935 12.0153 19.9969C12.0049 20.0001 11.9999 20 11.9999 20C11.9999 20 11.9948 20 11.9847 19.9969C11.9736 19.9935 11.9515 19.9852 11.9186 19.9649C11.8494 19.9225 11.7455 19.8359 11.6177 19.6737C11.3575 19.3436 11.0794 18.8038 10.8274 18.0477C10.3973 16.7574 10.0955 14.9972 10.019 13ZM15.9823 13C15.9051 15.1737 15.5782 17.1555 15.07 18.6802C14.9736 18.9694 14.8687 19.2483 14.7548 19.5131C17.5154 18.5005 19.5628 16.0099 19.9381 13H15.9823ZM19.9381 11C19.5628 7.99009 17.5154 5.49946 14.7548 4.48694C14.9524 4.94639 15.1263 5.45584 15.2767 6.00094C15.6657 7.41167 15.916 9.13314 15.9823 11H19.9381Z" fill="black"/>
        </svg>
      ),
      text: 'Explore Community',
      action: () => {
        onClose()
      }
    },
    {
      id: 'dashboard',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" clipRule="evenodd" d="M8.759 3H15.241C16.046 3 16.711 3 17.251 3.044C17.814 3.09 18.331 3.189 18.816 3.436C19.5686 3.81949 20.1805 4.43139 20.564 5.184C20.811 5.669 20.91 6.186 20.956 6.748C21 7.29 21 7.954 21 8.758V15.241C21 16.046 21 16.711 20.956 17.251C20.91 17.814 20.811 18.331 20.564 18.816C20.1805 19.5686 19.5686 20.1805 18.816 20.564C18.331 20.811 17.814 20.91 17.252 20.956C16.711 21 16.046 21 15.242 21H8.758C7.953 21 7.288 21 6.748 20.956C6.185 20.91 5.668 20.811 5.183 20.564C4.43039 20.1805 3.81849 19.5686 3.435 18.816C3.188 18.331 3.089 17.814 3.043 17.252C3 16.71 3 16.046 3 15.242V8.758C3 7.953 3 7.288 3.044 6.748C3.09 6.185 3.189 5.668 3.436 5.183C3.81949 4.43039 4.43139 3.81849 5.184 3.435C5.669 3.188 6.186 3.089 6.748 3.043C7.29 3 7.955 3 8.759 3ZM5 13V15.2C5 16.057 5 16.639 5.038 17.089C5.073 17.527 5.138 17.752 5.218 17.908C5.40974 18.2843 5.71569 18.5903 6.092 18.782C6.248 18.862 6.472 18.927 6.911 18.962C7.361 19 7.943 19 8.8 19H15.2C16.057 19 16.639 19 17.089 18.962C17.527 18.927 17.752 18.862 17.908 18.782C18.2843 18.5903 18.5903 18.2843 18.782 17.908C18.862 17.752 18.927 17.528 18.962 17.089C18.999 16.639 19 16.057 19 15.2V13H17C16.8408 13 16.6838 12.962 16.5422 12.8891C16.4007 12.8162 16.2785 12.7106 16.186 12.581L14.5 10.221L10.314 16.081C10.2215 16.2106 10.0994 16.3163 9.95779 16.3892C9.8162 16.4621 9.65925 16.5001 9.5 16.5001C9.34075 16.5001 9.1838 16.4621 9.04221 16.3892C8.90063 16.3163 8.7785 16.2106 8.686 16.081L6.486 13H5ZM19 11V8.8C19 7.943 19 7.361 18.962 6.911C18.927 6.473 18.862 6.248 18.782 6.092C18.5903 5.71569 18.2843 5.40974 17.908 5.218C17.752 5.138 17.528 5.073 17.089 5.038C16.639 5 16.057 5 15.2 5H8.8C7.943 5 7.361 5 6.911 5.038C6.473 5.073 6.248 5.138 6.092 5.218C5.71569 5.40974 5.40974 5.71569 5.218 6.092C5.138 6.248 5.073 6.472 5.038 6.911C5 7.361 5 7.943 5 8.8V11H7C7.15924 11 7.31618 11.038 7.45777 11.1109C7.59935 11.1838 7.72148 11.2894 7.814 11.419L9.5 13.779L13.686 7.919C13.7785 7.78937 13.9006 7.68371 14.0422 7.6108C14.1838 7.5379 14.3407 7.49987 14.5 7.49987C14.6593 7.49987 14.8162 7.5379 14.9578 7.6108C15.0994 7.68371 15.2215 7.78937 15.314 7.919L17.514 11H19Z" fill="black" />
        </svg>
      ),
      text: 'Dashboard',
      shortcut: 'Alt + H',
      action: () => {
        navigate('/admin/home')
        onClose()
      }
    },
    {
      id: 'settings',
      icon: <IconSettings />,
      text: 'Ajustes',
      shortcut: 'Alt + S',
      action: () => {
        dispatch(setShowModal('settings'))

        let basePath = location.pathname;
        basePath = basePath.replace(/\/settings\/[^\/]+/, "");
        basePath = basePath.replace(/\/$/, "");
        const newPath = `${basePath}/settings/general`;
        navigate(newPath);
      }
    },
    {
      id: 'help',
      icon: <IconHelp />,
      text: 'Ayuda',
      action: () => {
        onClose()
      }
    },
    {
      id: 'theme',
      icon: theme === 'dark' ? <MdLightMode size={18} className={styles.noFill}/> : <LunaDarkMode className={styles.noFill}/>,
      text: theme === 'dark' ? 'Modo claro' : 'Modo oscuro',
      shortcut: 'Alt + J',
      action: () => {
        onToggleTheme(theme === 'dark' ? 'light' : 'dark')
        onClose()
      }
    },
    {
      id: 'upgrade',
      icon: <StarPlus className={styles.plusStar}/>,
      text: 'Upgrade plan',
      action: () => {
        dispatch(setShowModal('plus'))
      },
      highlight: true
    },
    {
      id: 'logout',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 17L21 12L16 7" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 12H9" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      text: 'Log Out',
      action: () => {
        onClose()
      }
    }
  ]

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isOpen, onClose, menuRef, triggerRef]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!isOpen) return

      if (e.altKey) {
        e.preventDefault()
        const option = allMenuOptions.find(opt => opt.shortcut === `Alt + ${e.key.toUpperCase()}`)
        if (option) {
          option.action()
        }
      }
    }

    document.addEventListener('keydown', handleKeyPress)
    return () => document.removeEventListener('keydown', handleKeyPress)
  }, [isOpen, allMenuOptions])


  const { workspaces, selectedWorkspaceId } = useSelector(
    (state) => ({
      workspaces: state.workspace.workspaces,
      selectedWorkspaceId: state.workspace.selectedWorkspaceId,
    }),
    shallowEqual
  );

  const handleSaveUpgrade = async (workspace,workspaceId) => {
    await dispatch(selectedWorkspaceUserId({ workspaceId: workspaceId }));
    await dispatch(setSelectedWorkspaceId(workspaceId));
    //await dispatch(setSelectWorkspace(workspace));
    await dispatch(getSelectedWorkspace())
  };

  const newWorkspace = () => {
    let basePath = location.pathname;

    basePath = basePath.replace(/\/settings\/[^\/]+/, '');

    basePath = basePath.replace(/\/$/, '');

    const newPath = `${basePath}/settings/newWorkspace`;

    navigate(newPath);
  }
  if (!isOpen) {
    return null;
  }


  return (
    <div style={{
      position: 'fixed',
      top: '0px',
      right: '-9px',
      zIndex: 9999
    }}>
      <div ref={menuRef} className={styles.menuContainer} data-theme={theme}>
        {/* Header con información del usuario */}
        <div className={styles.userHeader}>
          <div className={styles.userAvatar}>
            <ProfileModalTemplate
              image={user?.profileImage}
              handleContactData={({ name, newValue }) => {
                if (name === 'profileImage' && user) {
                  dispatch(updateAccount({
                    data: {
                      id: user.id || user._id,
                      profileImage: newValue
                    }
                  }))
                }
              }}
              id={user?._id}
              initials={true}
              letters={user?.nombre?.split(' ').map(word => word[0] || 'U').slice(0, 2)}
              customStyle={{
                height: "48px",
                width: "48px"
              }}
              camStyles={{
                padding: "0"
              }}
            />
          </div>
          <div className={styles.userInfo}>
            <h3 className={styles.userName}>{user?.nombre || 'Usuario'}</h3>
            <p className={styles.userEmail}>{user?.email || 'usuario@email.com'}</p>
          </div>
        </div>

        {/* Separador de 15px */}
        <div className={styles.userHeaderSeparator}></div>

        {/* Sección de Workspace */}
        <div className={styles.workspaceSection}>
          <h4 className={styles.sectionTitle}>Switch Workspace</h4>
          <div className={styles.workspaceList}>

          {workspaces && workspaces.length > 0 ?[...workspaces]
              .sort((a, b) =>
                a._id === selectedWorkspaceId
                  ? -1
                  : b._id === selectedWorkspaceId
                    ? 1
                    : 0
              ).map((workspace) => (
               <div
                 className={`${styles.workspaceItem} ${selectedWorkspaceId === workspace._id ? styles.selected : ''}`}
                 onClick={() =>  workspace?.currentMember.status !== "pending" &&
                  handleSaveUpgrade(workspace,workspace._id)}
               >
                 <div className={styles.workspaceIcon}>
                 <img src={workspace?.image || ImageEmpty} alt="" />
                 </div>
                 <div className={styles.workspaceInfo}>
                   <span className={styles.workspaceNamece}>{workspace.title || t('workspaceName')}</span>
                   <span className={styles.workspaceRole}>{workspace.currentMember.role.title || workspace.currentMember.role.type}</span>
                 </div>
                 {selectedWorkspaceId === workspace._id && (
                   <div className={styles.checkmark}>
                    <IconVerify />
                   </div>
                 )}
               </div>
             )): (
              <div className={styles.SkeletonScreenContainer}>
                <SkeletonScreen
                  labelText={t("workspacesNotFound")}
                  helperText={t("workspacesListedHere")}
                  showInput={true}
                  enableLabelClick={false}
                />
              </div>)}
            <div className={styles.newWorkspaceItem} onClick={newWorkspace}>

              <div className={styles.workspaceIcon}>+</div>
              <span className={styles.workspaceName}>New Workspace</span>
            </div>
          </div>
        </div>

        {/* Opciones del menú */}
        <div className={styles.menuSection}>
          {allMenuOptions.map((option) => (
            <button
              key={option.id}
              className={`${styles.menuItem} ${option.highlight ? styles.highlighted : ''}`}
              onClick={option.action}
            >
              <div className={styles.menuItemContent}>
                <span className={styles.menuIcon}>{option.icon}</span>
                <span className={styles.menuText}>{option.text}</span>
              </div>
              {option.shortcut && (
                <span className={styles.shortcut}>{option.shortcut}</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default UserProfileMenuV2 