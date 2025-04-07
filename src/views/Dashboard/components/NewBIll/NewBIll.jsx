import React, { useEffect, useState } from "react";
import styles from "./NewBIll.module.css";
import InvoiceForm from "../InvoiceForm/InvoiceForm";
import Preview from "../Preview/Preview";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Factura from "../../assets/facturaEjemplo.png";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import { ReactComponent as WhiteFolder } from "../../assets/whiteFolder.svg";
import { ReactComponent as GrayChevron } from "../../assets/grayChevron.svg";
import { ReactComponent as ArrowSquare } from "../../assets/whiteArrowSquareIn.svg";
import { ReactComponent as WhiteText } from "../../assets/whiteText.svg";
import { ReactComponent as WhiteClock } from "../../assets/whiteClock.svg";
import { getOneDocsById } from "@src/actions/docs";

import SearchSVG from "../Automate/svgs/SearchSVG";

import CustomAutomationsWrapper from "../CustomAutomationsWrapper/CustomAutomationsWrapper";
import InputComponent from "../InputComponent/InputComponent";
import SelectLocation from "../SelectLocation/SelectLocation";
import Advertency from "../Automate/Components/Advertency/Advertency";
import AddEmailsInput from "../Automate/Components/AddEmailsInput/AddEmailsInput";
import CheckboxWithText from "../CheckboxWithText/CheckboxWithText";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import OptionsSwitchComponent from "../OptionsSwichComponent/OptionsSwitchComponent";
import useCloseOnEsc from "../../../../utils/useClose";
const company = {
  email: "coolmail@mail.com",
  phone: "341-59-15",
  website: "www.domain.com",
  address:
    "Pasaje Barcelona núm. 8, (08130), Santa Perpetua De Mogoda, Barcelona, Cataluña",
  cnae: "1234",
};

const NewBIll = ({ setShowNewBill }) => {
  const { user, updatingUserLoading } = useSelector((state) => state.user);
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
  const [showContent, setShowContent] = useState({
    info1: false,
    info2: false,
    info3: false,
    info4: false,
    info5: false,
    info6: false,
    info7: false,
  });

  const [showSelectOutputLocation, setShowSelectOutputLocation] =
    useState(false);
  const [activateRename, setActivateRename] = useState(false);
  // const handleConfigurationChange = (key, value) => {
  //   setConfiguration((prev) => ({
  //     ...prev,
  //     [key]: value,
  //   }));
  // };

  // const addConnection = (connection) => {
  //   const updatedConnections = [
  //     ...(configuration?.emailConnectionData || []),
  //     connection,
  //   ];
  //   handleConfigurationChange("emailConnectionData", updatedConnections);
  //   if (!configuration?.selectedEmailConnection) {
  //     handleConfigurationChange("selectedEmailConnection", connection.email);
  //   }
  // };
  const dispatch = useDispatch();

  const [editingNote, setEditingNote] = useState(false);
  const [editorContentFinal, setEditorContentFinal] = useState("");

  console.log(`usuario: ${user}`);

  const { id } = useParams();

  useEffect(() => {
    // console.log("id", id);
    // if (id) {
    //   setFileUploaded(true);
    // }

    const fn = async () => {
      setFileUploaded(true);
      // const db = await connectDB('db_automations')
      // const automation = await db.get(id)
      // console.log('automation', automation)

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
        <HeaderCard title={"Nueva factura"} setState={setShowNewBill}>
          <Button type="gray">
            <input type="checkbox" name="sendEmail" className={styles.accent} />
            Enviar por correo
          </Button>
          <Button>Guardar</Button>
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
