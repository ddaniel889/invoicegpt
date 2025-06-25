import Button from '../../../../components/Button/Button';
import styles from './CardExplore.module.css';
import {ReactComponent as StarExplore} from "../../../../assets/starExplore.svg"
import {ReactComponent as ShieldExplore} from "../../../../assets/shieldExplore.svg"
import {ReactComponent as CirclesExplore} from "../../../../assets/circlesExplore.svg"

export default function CardExplore({ 
  imageUrl, 
  title, 
  leftText, 
  rightText, 
  description, 
  onLeftButtonClick, 
  onRightButtonClick ,
  buttonText,
  buttonType
}) {
  return (
    <div className={styles.card}>
      <div className={styles.row1}>
        <div className={styles.avatar}></div>
        <div className={styles.texts}>
          <div className={styles.title}>{"Título de la plantilla"}</div>
          <div className={styles.subtitles}>
            <span>{"Aythen"} <StarExplore/> <ShieldExplore/></span>
            <span className={styles.rightSubtitle}>{"Hace un año"}</span>
          </div>
        </div>
      </div>
      <div className={styles.description}>{"Descripción"}</div>
      <div className={styles.row3}>
         <CirclesExplore style={{position:"absolute", left:"0", bottom:"5"}} />
        {buttonType == "white"? <Button type='white'  headerStyle={{borderRadius:"40px", zIndex:"1",fontWeight: "bold",
    fontSize: "14px"}} action={() => console.log()}>
                        {" "}
                        {buttonText} <input className={styles.inputInButton} type="text" placeholder='price price' />
                      </Button> : <Button  headerStyle={{borderRadius:"40px"}} action={() => console.log()}>
                        {" "}
                        {buttonText}
                      </Button> }
        
      </div>
    </div>
  );
}
