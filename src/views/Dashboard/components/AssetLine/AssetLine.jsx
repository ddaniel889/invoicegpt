import React, { useState, useEffect } from "react";
import styles from "./AssetLine.module.css";
import minus from "../../assets/minus.svg";
import Tags from "../Tags/Tags";
import tagIcon from "../../assets/tagIcon.svg";
import { ReactComponent as GrabIcon } from "../../assets/grabIcon.svg";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Button from "../Button/Button";
import { resizeImage } from "../../../../utils/resizeImage";
import ChangeImage from "../ChangeImage/ChangeImage";
import { setAsset,setFatherNewAsset,setIdFatherNewAsset } from "@src/slices/assetsSlices";
import { updateAsset } from "../../../../actions/assets";
import { ReactComponent as Pencil } from "../../assets/pencilEdit.svg";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { useNavigate, useLocation, useParams } from "react-router-dom";

const AssetLine = ({
  article,
  id,
  articlesEditing,
  editBaseImport,
  editQuantity,
  editTotal,
  toggleArticleEditing,
  handleDeleteActivo,
  setShowTaxModal,
  setShowDiscountModal,
  handleEditBaseImport,
  handleEditQuantity,
  handleEditTotal,
  handleInputChange,
  handleDeleteAsset,
  setNewAsset,
  taxQuantity,
  editingTax,
  handleInputChangeDiscount,
  editingDiscount,
  discountQuantity,
  setSelectedAssetLine
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id,
    });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const params = useParams();
  const location = useLocation();
  const [t] = useTranslation("InfoBill");

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

const [imageAsset, setImageAsset] = useState(null);
const [editing, setEditing] = useState(false)


useEffect(() => {
  editingTax && handleInputChange(id, "taxQuantity", taxQuantity)
},[taxQuantity])

useEffect(() => {
  editingDiscount && handleInputChange(id, "DiscountQuantity", discountQuantity)
},[discountQuantity])

useEffect(() => {
  article.image && setImageAsset(article.image)
},[])

  // useEffect(()=>{
  //   if(imageAsset){
  //   if(article.image !== imageAsset){
  //   dispatch(updateAsset({
  //     id: article?._id,
  //     assetData: {...article, image:imageAsset},
  //   }))}}
  // },[setImageAsset, imageAsset])

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      const resizedImage = await resizeImage(file);
      const imageUrl = URL.createObjectURL(resizedImage); // Convertimos la imagen redimensionada en una URL

      setImageAsset(imageUrl);

      // Puedes subirla al servidor o mostrarla en la app
    } catch (error) {
      console.error("Error al procesar la imagen:", error);
    }
  };

  return (
    <div ref={setNodeRef} style={style} className={styles.AssetLine}>
      <div style={{width:"100%", height:"100%", background:"transparent",cursor: "pointer",backgroundColor: "rgba(0, 0, 0, 0.001)"}}   
    //   onClick={(e) => {
    //     if(!editing && !article._id) {
    //       dispatch(setFatherNewAsset('panel'))
    //       dispatch(setAsset(null))
    //       setNewAsset(true)
    //     }
    // }}
    >
      <div className={styles.articleTitle}>
        <span></span>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
         
          {/* <Button
            type="border"
            action={(e) => {
              e.stopPropagation()
              setEditing(!editing)
              toggleArticleEditing(id);
            }}
          >
            <Pencil/>
          </Button> */}
          {/* <img
            src={minus}
            alt="Icon"
            className={styles.delete}
            onClick={(e) => {
              e.stopPropagation()
              handleDeleteAsset(id)
              handleDeleteActivo(id)
            }}
          /> */}
        </div>
      </div>
      <div className={styles.articleBody}>
        <div className={styles.grab}>
          <button {...attributes} {...listeners}>
            <GrabIcon className={styles.icon} {...attributes} {...listeners} />
          </button>
        </div>
        <div className={styles.info}>
          <div className={styles.test}>
            <div className={styles.leftInfo}>
          <div onClick={(e) =>{e.stopPropagation()}}>
          <ChangeImage  imageAsset={imageAsset} setImageAsset={setImageAsset} article={article}/>
          </div>
          <div>
              <input
                value={article.name}
                disabled={!articlesEditing[id]}
                onChange={(e) => handleInputChange(id, "name", e.target.value)}
                placeholder={t('article')}
                
              />
              <textarea
                className={styles.light}
                value={article.description}
                disabled={!articlesEditing[id]}
                onChange={(e) =>
                  handleInputChange(id, "description", e.target.value)
                }
                placeholder={t('description')}
              ></textarea>
              </div>
            </div>
              <div>
                No guardado
             </div>
            <div className={styles.row3}>
              <label>Cant.</label>
              <input type="text" name="" id="" placeholder={1}/>
              <input type="text" name="" id="" placeholder={"0,00 €"} />
              <button>Actualizar</button>
            </div>
             
            <div>
                        <Button type="white" headerStyle={{
            textDecoration:"underline",
            fontWeight:"500"
          }}  action={(e) => {
              e.stopPropagation()
                      dispatch(setAsset(article));
                      dispatch(setFatherNewAsset('panelWithAsset'));
                      dispatch(setIdFatherNewAsset(params.id))
                      navigate(`/admin/assets/${article._id}`,{ state: { backgroundLocation: location } });
            }}
              >{t('seeParameters')}
              </Button>
            </div>
            {/* <div className={styles.rightInfo}>
              <div>
                <p>{t('retailPrice')}</p>
                <p>90283912,38912 EUR</p>
              </div>
              <div>
                <p>{t('floorPrice')}</p>
                <p>90283912,38912 EUR</p>
              </div>
            </div> */}
          </div>
        </div>
          {/* <Button type="white" headerStyle={{
            textDecoration:"underline",
            fontWeight:"500"
          }}  action={(e) => {
              e.stopPropagation()
                      dispatch(setAsset(article));
                      dispatch(setFatherNewAsset('panelWithAsset'));
                      dispatch(setIdFatherNewAsset(params.id))
                      navigate(`/admin/assets/${article._id}`,{ state: { backgroundLocation: location } });
            }}
              >{t('seeParameters')}
              </Button> */}
      </div>
      {/* <div className={styles.articleTaxs}>
        <div className={styles.column}>
          <p>{t('quantity')}</p>
          <div className={styles.unitPrice}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <input
                type="text"
                placeholder={article.quantity}
                disabled={!editQuantity?.[id] || false}
              />
              {articlesEditing[id] && (
                <Button type="button" action={() => handleEditQuantity(id)}>
                  <Pencil/>
                </Button>
              )}
            </div>
            </div>
        </div>
        <div className={styles.column}>
          <p>{t('baseImport')}</p>
          <div className={styles.unitPrice}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <input
                type="text"
                placeholder={article.baseImport}
                disabled={!editBaseImport[id]}
              />
              {articlesEditing[id] && (
                <Button type="button" action={() => handleEditBaseImport(id)}>
                  <Pencil/>
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className={styles.column}>
          <p>{t('tax')}</p>
          <button
            className={styles.addTax}
            disabled={!articlesEditing[id]}
            onClick={() => {
              setSelectedAssetLine(id)
              setShowTaxModal(true)}
            }
            type="button"
          >
            {article.taxQuantity ? `${article.taxQuantity}%`: t('addTax')}
          </button>
        </div>
        <div className={styles.column}>
          <p>{t('discount')}</p>
          <button
            className={styles.addTax}
            disabled={!articlesEditing[id]}
            onClick={() => {
              setShowDiscountModal(true)
              setSelectedAssetLine(id)
            }}
              type="button"
          >
            { article.DiscountQuantity?.quantity ? `${article.DiscountQuantity.quantity}%`: t('addDiscount')}
          </button>
        </div>

        <div className={styles.column}>
          <p>{t('totalPvp')}</p>
          <div className={styles.unitPrice}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <input
                type="text"
                placeholder={article.baseImport}
                disabled={!editTotal?.[id]}
              />
             
              {articlesEditing[id] && (
                <Button type="button" action={() => handleEditTotal(id)}>
                  <Pencil/>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div> */}
      </div>
    </div>
  );
};

export default AssetLine;
