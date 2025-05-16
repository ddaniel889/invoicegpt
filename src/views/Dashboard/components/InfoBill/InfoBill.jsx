import React, { useState } from "react";
import styles from "./InfoBill.module.css";
import arrowDown from "../../assets/arrowDownBold.svg";
import NewAsset from "../NewAsset/NewAsset"
import InfoClientBill from "./InfoClientBill/InfoClientBill";
import profileImage from "../../assets/profileIcon.svg";
import AddTax from "../AddTax/AddTax";
import AddDiscount from "../AddDiscount/AddDiscount";
import NewContact from "../NewContact/NewContact";
import { DndContext, closestCenter } from "@dnd-kit/core";
import { SortableContext, useSortable, arrayMove } from "@dnd-kit/sortable";
import AssetLine from "../AssetLine/AssetLine";
import ParameterGrab from "../ParameterGrab/ParameterGrab";
import { deleteAssets } from "../../../../actions/assets";
import { useDispatch } from "react-redux";
import { getOneDocsById } from "../../../../actions/docs";
import { useTranslation } from "react-i18next";
const InfoBill = ({
  stateAsset,
  setStateAsset,
  stateContact,
  setStateContact,
  stateDoc,
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation("InfoBill");

  const [newAsset, setNewAsset] = useState(false)
  const [parametersEditing, setParametersEditing] = useState({});
  const [articlesEditing, setArticlesEditing] = useState({});
  const [editBaseImport, setEditBaseImport] = useState({});
  const [seeParameters, setSeeParameters] = useState(true);
  const [seeArticles, setSeeArticles] = useState(true);
  const [articlesTags, setArticlesTags] = useState({});
  const [parameters, setParameters] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [articles, setArticles] = useState([]);
  const [showTaxModal, setShowTaxModal] = useState(false);
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [showNewContactPopup, setShowNewContactPopup] = useState(false);
  const [taxQuantity,setTaxQuantity] = useState();
  const [editingTax,setEditingTax] = useState(false)
  const [discountQuantity,setDiscountQuantity] = useState()
  const [editingDiscount,setEditingDiscount] = useState(false)

  const toggleEditing = (id) => {
    setParametersEditing((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleArticleEditing = (id) => {
    setArticlesEditing((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleEditBaseImport = (id) => {
    setEditBaseImport((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };


  const handleAddParameter = () => {
    const newParameter = {
      id: Date.now(),
      name: `${t('parameter')} ${parameters.length + 1}`,
      value: `${t('parameterValue')} ${parameters.length + 1}`,
    };
    setParameters((prev) => [...prev, newParameter]);
  };
  const handleAddActivo = () => {
    const newActivo = {
      quantity: 1.0,
      baseImport: "0.0€",
      amount: "0.0 €",
      id: Date.now(),
      name: ``,
      description: ``,
    };
    setStateAsset((prev) => [...prev, newActivo]);
  };

  const handleDeleteParameter = (id) => {
    setParameters((prev) => prev.filter((param) => param.id !== id));
  };
  const handleDeleteActivo = (id) => {
    setStateAsset((prev) => prev.filter((param) => param.id !== id));
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setStateAsset((prev) => {
        const oldIndex = prev.findIndex((item) => item._id === active.id);
        const newIndex = prev.findIndex((item) => item._id === over.id);
        return arrayMove(prev, oldIndex, newIndex);
      });
      console.log("activo", active.id);
    }
  };
  const handleDragEndParameters = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setParameters((prev) => {
        const oldIndex = prev.findIndex((item) => item.id === active.id);
        const newIndex = prev.findIndex((item) => item.id === over.id);
        return arrayMove(prev, oldIndex, newIndex);
      });
      console.log(active.id);
    }
  };

  const handleInputChange = (id, field, value) => {
    setStateAsset((prev) =>
      prev.map((article) =>
        article._id === id ? { ...article, [field]: value } : article
      )
    );
  };
  const handleInputChangeDiscount = (id, value) => {
    setStateAsset((prev) =>
      prev.map((article) =>
        article._id === id ? { ...article, DiscountQuantity: {quantity: value} } : article
      )
    );
  };

  const handleDeleteAsset = async (id) => {
    console.log("id del asset a eliminar", id);
    await dispatch(deleteAssets({ clientSelected: id }));
    const response = await dispatch(
      getOneDocsById({
        docId: stateDoc._id,
      })
    );
    if (response.payload) {
      setStateAsset(response.payload.assets);
    }
  };

  return (
    <div className={styles.infoBillContainer}>
      <div className={styles.infoBill}>
        <InfoClientBill
          textareaPlaceHolder={t('textareaPlaceHolderContact')}
          urlImg={profileImage}
          placeholderInput={t('placeholderInputContact')}
          setShowNewContact={setShowNewContactPopup}
          contact={stateContact}
          setStateContact={setStateContact}
          stateDoc={stateDoc}
          textHeader={t('textHeader')}
          type="contact"
          setNewAssetFather={setNewAsset}
        />
      </div>
      <div className={styles.parameters}>
        <div className={styles.addParameters}>
          <button onClick={handleAddParameter}>{t('AddNewParameter')}</button>
        </div>
        <div
          className={styles.seeParameters}
          onClick={() => setSeeParameters((prev) => !prev)}
        >
          <p>
            <img
              src={arrowDown}
              alt="Icon"
              className={seeParameters && styles.arrowDown}
            />
            {t('parameters')} ({parameters.length})
          </p>
        </div>
        {parameters.length >= 1 && (
          <DndContext
            collisionDetection={closestCenter}
            onDragEnd={handleDragEndParameters}
          >
            <SortableContext items={parameters.map((item) => item.id)}>
              <div
                className={styles.parametersInfo}
                style={{
                  height: seeParameters ? "auto" : "0px",
                  padding: seeParameters ? "20px 0" : "0px",
                  borderBottom: !seeParameters && "1px solid transparent",
                }}
              >
                {parameters.map((param) => (
                  <ParameterGrab
                    article={param}
                    parametersEditing={parametersEditing}
                    toggleEditing={toggleEditing}
                    handleDeleteParameter={handleDeleteParameter}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}

        <InfoClientBill
          textareaPlaceHolder={t('textareaPlaceHolderAsset')}
          urlImg={profileImage}
          setShowNewContact={setShowNewContactPopup}
          placeholderInput={t('placeholderInputAsset')}
          showSearch={false}
          stateDoc={stateDoc}
          textHeader={t('textHeader')}
          type="asset"
          setStateAsset={setStateAsset}
        />
        <div className={styles.addParameters}>
          <button onClick={handleAddActivo}>{t('addAsset')}</button>
        </div>
        <div
          className={styles.seeParameters}
          onClick={() => setSeeArticles((prev) => !prev)}
        >
          <p>
            <img
              src={arrowDown}
              alt="Icon"
              className={seeArticles && styles.arrowDown}
            />
            {t('assetLine')} ({stateAsset?.length})
          </p>
        </div>
        {stateAsset?.length >= 1 && (
          <DndContext
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext items={stateAsset.map((item) => item._id)}>
              <div
                className={styles.parametersInfo}
                style={{
                  height: seeArticles ? "auto" : "0px",
                  padding: seeArticles ? "20px 0" : "0px",
                  borderBottom: !seeArticles && "1px solid transparent",
                }}
              >
                <div className={styles.articleBill} >
                  {stateAsset.map((item) => (
                    <AssetLine
                      key={item._id}
                      article={item}
                      id={item._id}
                      articlesEditing={articlesEditing}
                      editBaseImport={editBaseImport}
                      toggleArticleEditing={toggleArticleEditing}
                      handleDeleteActivo={handleDeleteActivo}
                      setShowTaxModal={setShowTaxModal}
                      setShowDiscountModal={setShowDiscountModal}
                      handleEditBaseImport={handleEditBaseImport}
                      handleInputChange={handleInputChange}
                      handleDeleteAsset={handleDeleteAsset}
                      setNewAsset={setNewAsset}
                      taxQuantity={taxQuantity}
                      setEditingTax={setEditingTax}
                      editingTax={editingTax}
                      handleInputChangeDiscount={handleInputChangeDiscount}
                      discountQuantity={discountQuantity}
                      editingDiscount={editingDiscount}
                    />
                  ))}
                </div>
              </div>
            </SortableContext>
          </DndContext>
        )}

        {showDiscountModal && (
          <AddDiscount
            setShowDiscountModal={setShowDiscountModal}
            isAnimating={isAnimating}
            setIsAnimating={setIsAnimating}
            setEditingDiscount={setEditingDiscount}
            setDiscountQuantity={setDiscountQuantity}
          />
        )}
        {showTaxModal && (
          <AddTax
            setShowTaxModal={setShowTaxModal}
            isAnimating={isAnimating}
            setIsAnimating={setIsAnimating}
            setTaxQuantity={setTaxQuantity}
            setEditingTax={setEditingTax}
          />
        )}
        {showNewContactPopup && (
          <NewContact setShowNewContact={setShowNewContactPopup} />
        )}
      </div>
      {newAsset && (<NewAsset setNewAsset={setNewAsset}/>)} 
    </div>
  );
};

export default InfoBill;
