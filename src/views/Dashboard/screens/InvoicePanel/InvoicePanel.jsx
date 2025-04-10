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

  const [isModalAutomate, setIsModalAutomate] = useState(false);
  const [typeContentAutomate, setTypeContentAutomate] = useState("");
  const [fileUploaded, setFileUploaded] = useState(false);
  const [showSelectLocation, setShowSelectLocation] = useState(false);
  const { user, updatingUserLoading } = useSelector((state) => state.user);
  const [hasNote, setHasNote] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [noteColor, setNoteColor] = useState("tagGreen");
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [editingNote, setEditingNote] = useState(false);
  const [editorContentFinal, setEditorContentFinal] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  console.log(`usuario: ${user}`);

  const { id } = useParams();

  const openModalAutomate = () => {
    setIsModalAutomate(true);
  };
  const closeModalAutomate = () => {
    setTypeContentAutomate("");
    setIsModalAutomate(false);
  };

  const handleShowContentAutomate = (type) => {
    setIsModalAutomate(false);
    setTypeContentAutomate(type);
  };

  const handleCloseContentAutomate = (type) => {
    setIsModalAutomate(false);
    setTypeContentAutomate("");
  };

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

  const handleEditNote = () => {
    setIsEditingNote((prev) => !prev);
  };

  const handleNoteChange = (e) => {
    setNoteText(e.target.value);
  };

  const handleNoteBlur = () => {
    setIsEditingNote(false);
  };

  const handleLabelClick = () => {
    setShowSelectLocation(true);
  };

  const [stateDoc, setStateDoc] = useState({})
  const [stateAsset, setStateAsset] = useState({})
  const [stateContact, setStateContact] = useState({})

  useEffect(() => {
    // console.log("id", id);
    // if (id) {
    //   setFileUploaded(true);
    // }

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

  // useEffect(() => {
  //   console.log('acaba de cambiar el contacto')
  //   console.log('id del doc', stateDoc._id)
  //   console.log('contactid', stateContact._id)
  //   dispatch(updateContactId({
  //     docId: stateDoc._id,
  //     contactId:stateContact._id

  //   }))
  // }, [stateContact])
  

  const [mobileSelectedDocument, setMobileSelectedDocument] = useState(false);
  const [showInfoMobileBill, setShowInfoMobileBill] = useState(false);
  const [createdNote, setCreatedNote] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [showSelectCurrencyPopup, setShowSelectCurrencyPopup] = useState(false);
  const [symbolSelected, setSymbolSelected] = useState("$");

  const [isAnimating, setIsAnimating] = useState(false);
  const [swiped, setSwiped] = useState(false);
  const [initialTotal, setInitialTotal] = useState(
    isNaN(Number(stateDoc?.total)) ? 0 : Number(stateDoc?.total)
  );
  useEffect(() => {
    setInitialTotal(isNaN(Number(stateDoc?.total)) ? 0 : Number(stateDoc?.total));
  }, [stateDoc?.total]); // Dependencia de stateDoc.total

  console.log('initialTotalinitialTotalinitialTotal',Number(initialTotal))

  const [approveDocument, setApproveDocument] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);

  const [files, setFiles] = useState([]);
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

  return (
    <PanelTemplate
      mobileSelectedDocument={mobileSelectedDocument}
      setMobileSelectedDocument={setMobileSelectedDocument}
      setSwiped={setSwiped}
      swiped={swiped}
      setSelectedPdf={setSelectedPdf}
    >
 
      {!fileUploaded ? (
        <SkeletonScreen
          handleDragOver={handleDragOver}
          handleDrop={handleDrop}
          handleFileChange={handleFileChangeInvoice}
          inputId="InvoiceInput"
          labelText="Selecciona una factura o arrastra y suelta"
          helperText="Digitaliza y gestiona todos tus documentos con FacturaGPT."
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
            initialTotal={initialTotal}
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
