import { useDispatch } from 'react-redux';
import { useTranslation } from "react-i18next";
import styles from './CardExplore.module.css';
import { v4 as uuidv4 } from 'uuid';
import { ReactComponent as AssetsIconMarketplace } from "../../../assets/assetsIconMarketplace.svg"
import { ReactComponent as AutomateIconMarketplace } from "../../../assets/automateIconMarketplace.svg"
import { ReactComponent as ChatIconMarketplace } from "../../../assets/chatIconMarketplace.svg"
import { ReactComponent as CirclesExplore } from "../../../assets/circlesExplore.svg"
import { ReactComponent as ContactsIconMarketplace } from "../../../assets/contactsIconMarketplace.svg"
import { ReactComponent as DocsIconMarketplace } from "../../../assets/docsIconMarketplace.svg"
import { ReactComponent as ImageDefaultMarketplace } from "../../../assets/imageDefaultMarketplace.svg"
import { ReactComponent as PadlockMarketplace } from "../../../assets/padlockMarketplace.svg"
import { ReactComponent as ShieldExplore } from "../../../assets/shieldExplore.svg"
import { ReactComponent as StarExplore } from "../../../assets/starExplore.svg"
import { ReactComponent as StarMarketplace } from "../../../assets/starMarketplace.svg"
import Button from '../../../components/Button/Button';
import { setShowModal } from '../../../../../slices/userSlices';
import { useEffect, useState } from 'react';
import { drawPage } from 'pdf-lib';
import { useNavigate } from 'react-router-dom';

const getRelativeTime = (dateString) => {
  if (!dateString) return 'fecha inválida';

  const date = new Date(dateString);
  const now = new Date();

  if (isNaN(date.getTime())) return 'fecha inválida';

  const diffMs = now - date;
  if (diffMs < 0) return 'fecha futura';

  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) {
    return 'hace unos segundos';
  }

  if (hours < 1) {
    return `hace ${minutes} minuto${minutes === 1 ? '' : 's'}`;
  }

  if (days < 1) {
    return `hace ${hours} hora${hours === 1 ? '' : 's'}`;
  }

  return `hace ${days} día${days === 1 ? '' : 's'}`;
};
export default function CardExplore({
  imageUrl,

  review,
  shield,
  father,
  name,
  creator,
  data,
  tablesWorkspaces
}) {
  const [t] = useTranslation("ChatView");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const handleTryChat =(selectedAgent)=>{
    navigate(`/admin/chat/${selectedAgent}/${uuidv4()}`, {
        state: {
          rowId: "",
          useDefaultAgent: selectedAgent
        },
      });
  }
  console.log(data.workspaceInfo?.accountName,'superdata')
  return (
    <div className={styles.card}  onClick={() => {
       let enrichedData = { ...data };
        
        if (father === 'workspaces' && Array.isArray(tablesWorkspaces)) {
          enrichedData.tables = tablesWorkspaces;
        }
      dispatch(
        setShowModal({
          modal: "infoExploreCommunity",
          type: father == 'workspaces' ? 'workspaces' : 'agents',
          selectedOptionCommunity: enrichedData,
        })
      );
    }}>
      <div className={styles.row1}>
        <div className={styles.left}>
          {imageUrl ? (
            <img src={imageUrl} className={styles.avatar} />
          ) : (
            <div className={styles.avatar}>{father == 'workspaces' && <ImageDefaultMarketplace />}</div>
          )}
          <div className={styles.texts}>
            <div className={styles.title}>{father == 'workspaces' ? data.title : data.name || t('agentName')}<StarExplore /></div>
            <div className={styles.subtitles}>
              <div className={styles.description}>{father == 'workspaces' ? t('availableRoles') : data.description || t('descriptionPlaceholder')}</div>

            </div>
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.firstLine} style={{justifyContent:"right !important"}}>
            <span>{data.workspaceInfo?.accountName || data.creatorName}</span>
            <span>{creator?.nombre} <StarExplore width={10} height={10} /> {shield && <ShieldExplore width={11} height={11} />}</span>
            <span>{getRelativeTime(data.createdAt)} <PadlockMarketplace width={10} height={10} /></span>
          </div>
          <div className={styles.secondLine}>
            <button> {data.totalChats} {father == 'workspaces' ? <ContactsIconMarketplace width={11} height={11} /> : <ChatIconMarketplace width={11} height={11} />}  </button>
            <button> 99 {father == 'workspaces' ? <AssetsIconMarketplace width={11} height={11} /> : <AutomateIconMarketplace width={11} height={11} />}  </button>
            {father == 'workspaces' && <button> 99 <DocsIconMarketplace width={11} height={11} /> </button>}
          </div>
        </div>
      </div>

      <div className={styles.row2}>
        <div className={styles.left}>
          <Button headerStyle={{ borderRadius: "40px", fontSize: "12px" }} action={() => console.log()}>
            {" "}
            {father == 'workspaces' ? t('saveWorkspace') : t('saveBot')}
          </Button>
          {father != 'workspaces' && <Button headerStyle={{ borderRadius: "40px", fontSize: "12px" }} action={(e) => {
            e.stopPropagation();
            handleTryChat(data._id)}}>
            {" "}
            {t('tryChat')}
          </Button>}
          <Button type='white' headerStyle={{
            borderRadius: "40px", zIndex: "1", fontWeight: "bold",
            fontSize: "12px"
          }}
            action={() => console.log()}
          >
            {" "}
            {father == 'workspaces' ? t('buyWorkspace') : t('buyBot')} <input className={styles.inputInButton} type="text" placeholder={`${t('price')} ${t('price')}`} />
          </Button>
          <div className={styles.textContainer}>
            <span className={styles.colorGrey}>{t(`${t('usedBy')} 99 ${t('users')}`)}</span>
            <StarMarketplace />
            <span>{review || t('noRatings')}</span>
          </div>
        </div>
        <div className={styles.right}>
          {father != 'workspaces' && <CirclesExplore />}
        </div>


      </div>
    </div>
  );
}
