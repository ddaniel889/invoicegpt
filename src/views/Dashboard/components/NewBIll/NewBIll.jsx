import React, { useEffect, useState } from "react";
import styles from "./NewBIll.module.css";
import InvoiceForm from "../InvoiceForm/InvoiceForm";
import Preview from "../Preview/Preview";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Factura from "../../assets/facturaEjemplo.png";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import { getOneDocsById } from "@src/actions/docs";
import useCloseOnEsc from "../../../../utils/useClose";
import { useTranslation } from "react-i18next";
import { FaClock} from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { TbAlertTriangleFilled } from "react-icons/tb";
import { GoXCircleFill } from "react-icons/go";
import { LuTrash2 } from "react-icons/lu";
const company = {
  email: "coolmail@mail.com",
  phone: "341-59-15",
  website: "www.domain.com",
  address:
    "Pasaje Barcelona núm. 8, (08130), Santa Perpetua De Mogoda, Barcelona, Cataluña",
  cnae: "1234",
};

const NewBIll = ({ setShowNewBill }) => {
  const { t } = useTranslation("navbarAdmin");

  const { user } = useSelector((state) => state.user);
  const [hasNote, setHasNote] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [showInfoMobileBill, setShowInfoMobileBill] = useState(false);

  console.log(`usuario: ${user}`);

  const handleAddNote = () => {
    setHasNote(true);
    setNoteText("");
  };

  const handleEditNote = () => {
    setIsEditingNote((prev) => !prev);
  };

  const handleNoteChange = (e) => {
    setNoteText(e.target.value);
  };

  const handleNoteBlur = () => {
    setIsEditingNote(false);
  };

  const dispatch = useDispatch();

  const [editingNote, setEditingNote] = useState(false);
  const [editorContentFinal, setEditorContentFinal] = useState("");

  console.log(`usuario: ${user}`);

  const { id } = useParams();

  useEffect(() => {


    const fn = async () => {
      setFileUploaded(true);
   
      const response = await dispatch(
        getOneDocsById({
          docId: id,
        })
      );
      console.log("db", response);
    };

    if (id) {
      fn();
    }
  }, [id]);

  const [createdNote, setCreatedNote] = useState(false);
  const [noteColor, setNoteColor] = useState("tagGreen");
  const [fileUploaded, setFileUploaded] = useState(false);
  const [approveDocument, setApproveDocument] = useState(false);

  useCloseOnEsc(setShowNewBill)
  return (
    <div>
      <div className={styles.bg} onClick={() => setShowNewBill(false)}></div>
      <div className={styles.newBillContainer}>
        <HeaderCard title={t('newInvoice')} setState={setShowNewBill} father={'newBill'}>
          <Button type="gray">
            <input type="checkbox" name="sendEmail" className={styles.accent} />
            {t('sendByEmail')}
          </Button>
          <Button>{t('sendByEmail')}</Button>
        </HeaderCard>
        <div className={styles.newBillContent}>
        
          <InvoiceForm
            hasNote={hasNote}
            setHasNote={setHasNote}
            handleAddNote={handleAddNote}
            noteText={noteText}
            handleNoteChange={handleNoteChange}
            handleNoteBlur={handleNoteBlur}
            isEditingNote={isEditingNote}
            handleEditNote={handleEditNote}
            showInfoMobileBill={showInfoMobileBill}
            setShowInfoMobileBill={setShowInfoMobileBill}
          />
          <Preview
            icons = {[<FaCheckCircle />,<FaClock />,<TbAlertTriangleFilled />,<GoXCircleFill />,<LuTrash2 />]}
            companyInfo={company}
            document={Factura}
            handleAddNote={handleAddNote}
            setSelectedCurrency={setSelectedCurrency}
            selectedCurrency={selectedCurrency}
            setShowInfoMobileBill={setShowInfoMobileBill}
            isNewBill={true}
            setEditingNote={setEditingNote}
            editingNote={editingNote}
            setCreatedNote={setCreatedNote}
            createdNote={createdNote}
            noteColor={noteColor}
            editorContentFinal={editorContentFinal}
            setEditorContentFinal={setEditorContentFinal}
            approveDocument={approveDocument}
            setApproveDocument={setApproveDocument}

            // customStyles={{ paddingBottom: "230px" }}
          />
        </div>
      </div>
    </div>
  );
};

export default NewBIll;
