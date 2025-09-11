import { redirect } from 'react-router-dom';
import { useNavigate} from "react-router-dom";
import { useTranslation } from 'react-i18next';
import React from 'react'
import styles from "./RedirectionCategoryHelp.module.css";
import { ReactComponent as LikeIcon } from "../../assets/likeIcon.svg";
import { ReactComponent as NotLike } from "../../assets/notLike.svg";
import { ReactComponent as SendSuggestions } from "../../assets/sendsuggestions.svg";

export default function RedirectionCategoryHelp({SelectedCategory, articles}) {
    const navigate = useNavigate();
    
const Redirect = {
    firstSteeps: {
        redirectLast : "",
        redirectNext : "yourAccount"
    },
    yourAccount: {
        redirectLast : "firstSteeps",
        redirectNext : "tables"
    },
    tables: {
        redirectLast : "yourAccount",
        redirectNext : "automatize"
    },
    automatize: {
        redirectLast : "tables",
        redirectNext : "agents"
    },
    agents: {
        redirectLast : "automatize",
        redirectNext : "docs"
    },
    docs: {
        redirectLast : "agents",
        redirectNext : "activity"
    },
    activity: {
        redirectLast : "docs",
        redirectNext : "comunity"
    },
    comunity: {
        redirectLast : "activity",
        redirectNext : "security"
    },
    security: {
        redirectLast : "comunity",
        redirectNext : "subscription"
    },
    subscription: {
        redirectLast : "security",
        redirectNext : ""
    },
  };
  
  const currentArticleLast = articles?.find(article => article.key === Redirect[SelectedCategory].redirectLast);
  const iconLast = currentArticleLast ? currentArticleLast.icon : null;

  const currentArticleNext = articles?.find(article => article.key === Redirect[SelectedCategory].redirectNext);
  const iconNext = currentArticleNext ? currentArticleNext.icon : null;
  
  const { t } = useTranslation("helpPage");
  return (
    
    <div className={styles.containerRedirectionFooter}>
        <div className={styles.contenRedirection}>
            <div className={styles.contentUtils}>
                <span style={{color:"#515357"}}>{t("it_was_utils_this_help")}</span>
                <div style={{display:"flex",gap:"4px"}}>
                    <p className={styles.backGroundRedirect}><LikeIcon/> {t("yes")}</p> 
                    <p className={styles.backGroundRedirect}><NotLike/> {t("no")}</p> 
                </div>
                <div>
                    <p style={{color:"#666666", display:"flex", gap:"4px"}}><SendSuggestions/> {t("send_suggested")}</p> 
                </div>
            </div>
            <div>
                <p style={{color:"#66666666"}} >Actualizado el 1 Sept de 2025</p>
            </div>
        </div>
        <div className={styles.RedirectionLink}>
            <span
            style={{display:"flex", alignItems:"center", gap:"5px"}}
            onClick={()=>(
                navigate(`/help/${Redirect[SelectedCategory].redirectLast}`)
            )}
            >
              {iconLast}  {t(`${Redirect[SelectedCategory].redirectLast}`)}   
            </span>
            <span
            style={{display:"flex", alignItems:"center", gap:"5px"}}
            onClick={()=>(
                navigate(`/help/${Redirect[SelectedCategory].redirectNext}`)
            )}
            >
               {iconNext} {t(`${Redirect[SelectedCategory].redirectNext}`)}   
            </span>

        </div>
    </div>
  )
}
