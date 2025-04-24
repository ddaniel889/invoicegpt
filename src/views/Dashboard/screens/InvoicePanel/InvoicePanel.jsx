import styles from "./InvoicePanel.module.css";
import InvoiceForm from "../../components/InvoiceForm/InvoiceForm.jsx";
import Preview from "../../components/Preview/Preview.jsx";
import { useState, useEffect } from "react";
import Factura from "../../assets/facturaEjemplo.png";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PanelTemplate from "../../components/PanelTemplate/PanelTemplate.jsx";
import SkeletonScreen from "../../components/SkeletonScreen/SkeletonScreen.jsx";
import SelectLocation from "../../components/SelectLocation/SelectLocation.jsx";

import CreateNotePopup from "../../components/CreateNotePopup/CreateNotePopup.jsx";

// import { dispatch } from "d3";
import { getOneDocsById } from "@src/actions/docs";
import { updateContactId } from "../../../../actions/docs.js";
import { useTranslation } from "react-i18next";

const company = {
  email: "coolmail@mail.com",
  phone: "341-59-15",
  website: "www.domain.com",
  address:
    "Pasaje Barcelona núm. 8, (08130), Santa Perpetua De Mogoda, Barcelona, Cataluña",
  cnae: "1234",
};

export default function InvoicePanel() {
  const dispatch = useDispatch();
  const [t] = useTranslation("InvoiceForm");
  const [fileUploaded, setFileUploaded] = useState(false);
  const [showSelectLocation, setShowSelectLocation] = useState(false);
  const { user } = useSelector((state) => state.user);
  const [hasNote, setHasNote] = useState(false);
  const [noteColor, setNoteColor] = useState("tagGreen");
  const [editingNote, setEditingNote] = useState(false);
  const [editorContentFinal, setEditorContentFinal] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  console.log(`usuario: ${user}`);

  const { id } = useParams();


  const handleFileChangeInvoice = (event) => {
    if (event.target.files.length > 0) {
      setFileUploaded(true);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const handleDrop = (event) => {
    event.preventDefault();
    if (event.dataTransfer.files.length > 0) {
      setFileUploaded(true);
      setShowSelectLocation(true);
    }
  };

  const handleAddNote = () => {
    setHasNote(true);
  };


  const handleLabelClick = () => {
    setShowSelectLocation(true);
  };

  const [stateDoc, setStateDoc] = useState({})
  const [stateAsset, setStateAsset] = useState({})
  const [stateContact, setStateContact] = useState({})

  useEffect(() => {
   
    console.log('$$$$$ id', id)


    const fn = async () => {
      setFileUploaded(true);
      // const db = await connectDB('db_automations')
      // const automation = await db.get(id)
      // console.log('automation', automation)

      console.log('id', id)
      const response = await dispatch(
        getOneDocsById({
          docId: id,
        })
      );

      console.log("db", response);
      if (response.payload) {
        setStateDoc(response.payload.doc)
        setStateAsset(response.payload.assets)
        setStateContact(response.payload.contact)
      }
    };

    if (id) {
      fn();
    }
  }, [id]);


  

  const [mobileSelectedDocument, setMobileSelectedDocument] = useState(false);
  const [showInfoMobileBill, setShowInfoMobileBill] = useState(false);
  const [createdNote, setCreatedNote] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [showSelectCurrencyPopup, setShowSelectCurrencyPopup] = useState(false);
  const [symbolSelected, setSymbolSelected] = useState("$");
const [selectedFileS3, setSelectedFileS3] = useState(null)
  const [isAnimating, setIsAnimating] = useState(false);
  const [swiped, setSwiped] = useState(false);

  const [initialSubTotal, setInitialSubTotal] = useState(
    isNaN(Number(stateDoc?.total)) ? 0 : Number(stateDoc?.total)
  );
  useEffect(() => {
    setInitialSubTotal(isNaN(Number(stateDoc?.total)) ? 0 : Number(stateDoc?.total));
  }, [stateDoc?.total]); // Dependencia de stateDoc.total


  const [approveDocument, setApproveDocument] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);

  const [selectedPdf, setSelectedPdf] = useState(null);
  useEffect(() => {
    if (selectedPdf) {
      // Asegúrate de que selectedPdf contenga solo el nombre del archivo
      const fileName = selectedPdf.split("/").pop(); // Extrae solo el nombre del archivo
      console.log(fileName);
      // Construir la URL para el archivo PDF
      const pdfUrl = require(`../../assets/pdfs/${fileName}`);

      // Actualiza el estado con la URL del archivo PDF
      setPdfUrl(pdfUrl);
    }
  }, [selectedPdf]); // El efecto se ejecuta cada vez que selectedPdf cambia
// console.log('selectedFileS3selectedFileS3selectedFileS3selectedFileS3',selectedFileS3.Key)
const key = selectedFileS3?.Key;
const fullFileName = key?.split("/").pop(); // ejemplo: FILE-uuid_nombreReal.ext

const underscoreIndex = fullFileName?.indexOf("_");
const fileNameS3 = underscoreIndex !== -1 
  ? fullFileName?.slice(underscoreIndex + 1) 
  : fullFileName;

console.log("Nombre final:", fileNameS3); 

  return (
    <PanelTemplate
      mobileSelectedDocument={mobileSelectedDocument}
      setMobileSelectedDocument={setMobileSelectedDocument}
      setSwiped={setSwiped}
      swiped={swiped}
      setSelectedPdf={setSelectedPdf}
      setSelectedFileS3={setSelectedFileS3}
    >
 
      {!fileUploaded ? (
        <SkeletonScreen
          handleDragOver={handleDragOver}
          handleDrop={handleDrop}
          handleFileChange={handleFileChangeInvoice}
          inputId="InvoiceInput"
          labelText={t('labelText')}
          helperText={t('helperText')}
          showInput={true}
          enableLabelClick={true}
          onLabelClick={handleLabelClick}
        />
      ) : (
        // <div
        //   className={styles.inputContainer}
        //   onDragOver={handleDragOver}
        //   onDrop={handleDrop}
        // >
        //   <input
        //     type="file"
        //     onChange={handleFileChangeInvoice}
        //     placeholder="Selecciona una factura o arrastra"
        //     id="InvoiceInput"
        //   />
        //   <label
        //     onClick={() => document.querySelector("#InvoiceInput").click()}
        //   >
        //     Selecciona una factura o arrastra y suelta <br /> Digitaliza y
        //     gestiona todos tus documentos con FacturaGPT.
        //   </label>
        // </div>
        <> 
        {/* {fileNameS3} */}
          <InvoiceForm
            handleAddNote={handleAddNote}
            noteColor={noteColor}
            setEditingNote={setEditingNote}
            idFile={id}
            showInfoMobileBill={showInfoMobileBill}
            setShowInfoMobileBill={setShowInfoMobileBill}
            createdNote={createdNote}
            editorContentFinal={editorContentFinal}
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            stateContact={stateContact}
            setStateContact={setStateContact}
            stateAsset={stateAsset}
            setStateAsset={setStateAsset}
            stateDoc={stateDoc}
            setStateDoc={setStateDoc}
            setSelectedCurrency={setSelectedCurrency}
            selectedCurrency={selectedCurrency}
            setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
            showSelectCurrencyPopup={showSelectCurrencyPopup}
            setSymbolSelected={setSymbolSelected}
            fileNameS3={fileNameS3}
          />
          {/* <div style={{ width: '50px', height: '50px' }}>
            {JSON.stringify(stateDoc)}
          </div> */}
          {showSelectLocation && (
            <SelectLocation onClose={() => setShowSelectLocation(false)} />
          )}
         
          <Preview
            companyInfo={company}
            document={Factura}
            handleAddNote={handleAddNote}
            setEditingNote={setEditingNote}
            editingNote={editingNote}
            setShowInfoMobileBill={setShowInfoMobileBill}
            setMobileSelectedDocument={setMobileSelectedDocument}
            setCreatedNote={setCreatedNote}
            createdNote={createdNote}
            noteColor={noteColor}
            editorContentFinal={editorContentFinal}
            setEditorContentFinal={setEditorContentFinal}
            setSelectedCurrency={setSelectedCurrency}
            selectedCurrency={selectedCurrency}
            setSwiped={setSwiped}
            swiped={swiped}
            setHasNote={setHasNote}
            approveDocument={approveDocument}
            setApproveDocument={setApproveDocument}
            setSelectedPdf={setSelectedPdf}
            selectedPdf={selectedPdf}
            pdfUrl={pdfUrl}
            stateDoc={stateDoc}
            setStateDoc={setStateDoc}
            initialSubTotal={initialSubTotal}
            setInitialSubTotal={setInitialSubTotal}
            selectedFileS3={selectedFileS3}
          />
          {hasNote && (
            <>
              <CreateNotePopup
                hasNote={hasNote}
                setHasNote={setHasNote}
                noteColor={noteColor}
                setNoteColor={setNoteColor}
                setCreatedNote={setCreatedNote}
                editorContentFinal={editorContentFinal}
                setEditorContentFinal={setEditorContentFinal}
                setEditingNote={setEditingNote}
                editingNote={editingNote}
                isAnimating={isAnimating}
                setIsAnimating={setIsAnimating}
              />
            </>
          )}
        </>
      )}
    </PanelTemplate>
  );
}
