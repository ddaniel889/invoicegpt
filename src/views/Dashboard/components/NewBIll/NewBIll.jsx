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
import { FaClock } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { TbAlertTriangleFilled } from "react-icons/tb";
import { GoXCircleFill } from "react-icons/go";
import { LuTrash2 } from "react-icons/lu";
import SendEmailModal from "../SendEmailModal/SendEmailModal";
import { getOneContact } from "../../../../actions/contacts";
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
  const { contact, fatherNewContact } = useSelector((state) => state.contacts);

  const { user } = useSelector((state) => state.user);
  const [hasNote, setHasNote] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [showInfoMobileBill, setShowInfoMobileBill] = useState(false);
  const [stateContact, setStateContact] = useState({});



  const [showSelectLocation, setShowSelectLocation] = useState(false);
  const [isEditing, setIsEditing] = useState(false);


  const { id } = useParams();




  const [stateDoc, setStateDoc] = useState({});
  const [stateAsset, setStateAsset] = useState({});



  const [mobileSelectedDocument, setMobileSelectedDocument] = useState(false);
  const [showSelectCurrencyPopup, setShowSelectCurrencyPopup] = useState(false);
  const [symbolSelected, setSymbolSelected] = useState("$");
  const [selectedFileS3, setSelectedFileS3] = useState(null);
  const [swiped, setSwiped] = useState(false);




  useEffect(() => {
    if (id) {
      const fn = async () => {
        console.log("id desde newcontact", id);
        const response = await dispatch(getOneContact({ clientId: id }));
        setStateContact({
          contactName: response.payload.contactName,
          companyEmail: response.payload.companyEmai,
          companyPhoneNumber: response.payload.companyPhoneNumber,
          codeCountry: response.payload.codeCountry,
          type: response.payload.type || "company",
          webSite: response.payload.webSite,
          billingEmail: response.payload.billingEmail,
          contactZip: response.payload.contactZip,
          country: response.payload.country,
          contactCif: response.payload.contactCif,
          preferredCurrency: response.payload.preferredCurrency,
          cardNumber: response.payload.cardNumber,
          dni: response.payload.dni,
          taxNumber: response.payload.taxNumber,
          companyAddress: response.payload.companyAddress,
          companyCity: response.payload.companyCity,
          companyProvince: response.payload.companyProvince,
          companyCountry: response.payload.companyCountry,
          infoBill: response.payload.infoBill,
          paymethod: response.payload.paymethod,
          parameters: response.payload.parameters || [],
          image: response.payload.image, // Inicializamos la imagen como un valor vacío
        });
      };
      fn();
    }
  }, [contact]);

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

  // useEffect(() => {
  //   const fn = async () => {
  //     setFileUploaded(true);

  //     const response = await dispatch(
  //       getOneDocsById({
  //         docId: id,
  //       })
  //     );
  //     console.log("db", response);
  //   };

  //   if (id) {
  //     fn();
  //   }
  // }, [id]);

  const [createdNote, setCreatedNote] = useState(false);
  const [noteColor, setNoteColor] = useState("tagGreen");
  const [fileUploaded, setFileUploaded] = useState(false);
  const [approveDocument, setApproveDocument] = useState(false);
  const [sendEmail, setSendEmail] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [fileNameS3, setFileNameS3] = useState(null);



  useCloseOnEsc(setShowNewBill);




  const [initialSubTotal, setInitialSubTotal] = useState(
    isNaN(Number(stateDoc?.total)) ? 0 : Number(stateDoc?.total)
  );
  useEffect(() => {
    setInitialSubTotal(
      isNaN(Number(stateDoc?.total)) ? 0 : Number(stateDoc?.total)
    );
  }, [stateDoc?.total]); // Dependencia de stateDoc.total

  const [pdfUrl, setPdfUrl] = useState(null);

  const [selectedPdf, setSelectedPdf] = useState(null);
  return (
    <div>
      <div className={styles.bg} onClick={() => setShowNewBill(false)}></div>
      <div className={styles.newBillContainer}>
        <HeaderCard
          title={t("newInvoice")}
          setState={setShowNewBill}
          father={"newBill"}
        >
          <Button>
            {t('seeMail')}
          </Button>
          <Button type="gray" action={() => setSendEmail(true)}>
            <input type="checkbox" name="sendEmail" className={styles.accent} />
            {t("sendByEmail")}
          </Button>
          <Button>{t("save")}</Button>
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
            stateContact={stateContact}
            setStateContact={setStateContact}
            setFileNameS3={setFileNameS3}
            fileNameS3={fileNameS3}


            isNewBill={true}
            noteColor={noteColor}
            setEditingNote={setEditingNote}
            idFile={id}
            createdNote={createdNote}
            editorContentFinal={editorContentFinal}
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            stateAsset={stateAsset}
            setStateAsset={setStateAsset}
            stateDoc={stateDoc}
            setStateDoc={setStateDoc}
            setSelectedCurrency={setSelectedCurrency}
            selectedCurrency={selectedCurrency}
            setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
            showSelectCurrencyPopup={showSelectCurrencyPopup}
            setSymbolSelected={setSymbolSelected}
            selectedFileS3={selectedFileS3}
            setSelectedFileS3={setSelectedFileS3}

          />
          <Preview
            icons={[
              <FaCheckCircle />,
              <FaClock />,
              <TbAlertTriangleFilled />,
              <GoXCircleFill />,
              <LuTrash2 />,
            ]}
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



            setSwiped={setSwiped}
            swiped={swiped}
            setHasNote={setHasNote}
            setSelectedPdf={setSelectedPdf}
            selectedPdf={selectedPdf}
            pdfUrl={pdfUrl}
            stateDoc={stateDoc}
            setStateDoc={setStateDoc}
            initialSubTotal={initialSubTotal}
            setInitialSubTotal={setInitialSubTotal}
            selectedFileS3={selectedFileS3}
          />
        </div>
      </div>
      {sendEmail && (
        <div
          style={{
            position: "fixed",
            // top: 0,
            // left: 0,
            // width: "100vw",
            // height: "100vh",
            // backgroundColor: "rgba(0, 0, 0, 0.5)", // opcional: para dar un fondo semitransparente
            // display: "flex",
            // alignItems: "center",
            // justifyContent: "center",
            zIndex: 9999,
          }}
        >
          <SendEmailModal
            setMailModal={setSendEmail}
            mailModal={sendEmail}
            isAnimating={isAnimating}
            setIsAnimating={setIsAnimating}
            // currentId={currentId}
            // pdfUrl={pdfUrl}
            // setSeeBill={setSeeBill}
            // file={file}
            // setFile={setFile}
            // pdfName={pdfName}
            // pdfType={pdfType}
          />
        </div>
      )}
    </div>
  );
};

export default NewBIll;
