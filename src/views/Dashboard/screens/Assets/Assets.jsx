import React, { useEffect, useRef, useState } from "react";
import styles from "./Assets.module.css";
import plusIcon from "../../assets/Plus Icon.svg";
import optionDots from "../../assets/optionDots.svg";
import { useTranslation } from "react-i18next";
import KIcon from "../../assets/KIcon.svg";
import imageEmpty from "../../assets/ImageEmpty.svg";
import ModalTemplate from "../../components/ModalTemplate/ModalTemplate";
import EditableInput from "../Contacts/EditableInput/EditableInput";
import ProfileModalTemplate from "../../components/ProfileModalTemplate/ProfileModalTemplate";
import { ReactComponent as DownloadIcon } from "../../assets/downloadIconGray.svg";

import { ParametersLabel } from "../../components/ParametersLabel/ParametersLabel";
import Tags from "../../components/Tags/Tags";
import { useDispatch, useSelector } from "react-redux";

import {
  deleteAssetFromDocs,
  getOneDocsById,
} from "@src/actions/docs";

import {
  getAllAssets,
} from "@src/actions/assets";

import PanelTemplate from "../../components/PanelTemplate/PanelTemplate";
import ImportContactsAndAssets from "../../components/ImportContactsAndProducts/ImportContactsAndProducts";
import NewAsset from "../../components/NewAsset/NewAsset";
import useFocusShortcut from "../../../../utils/useFocusShortcut";
import SkeletonScreen from "../../components/SkeletonScreen/SkeletonScreen";
import DynamicTable from "../../components/DynamicTable/DynamicTable";
import ClientsHeader from "../../components/ClientsHeader/ClientsHeader";
import OptionsPopup from "../../components/OptionsPopup/OptionsPopup";
import FiltersDropdownContainer from "../../components/FiltersDropdownContainer/FiltersDropdownContainer";
import NewContact from "../../components/NewContact/NewContact";
import { useLocation } from "react-router-dom";
import PaginationTables from "../../components/PaginationTables/PaginationTables";
import {  setAsset } from "@src/slices/assetsSlices";
import { deleteAssets } from "../../../../actions/assets";
const Assets = () => {
  const { t } = useTranslation("Assets");
  const dispatch = useDispatch();
  const location = useLocation();
  const [clientSelected, setClientSelected] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showImportAssets, setShowImportAssets] = useState(
    location.state?.showImport || false
  );
  const [newClient, setShowNewClient] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedClientIds, setSelectedClientIds] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);

  const { docByClient, loading } = useSelector((state) => state.docs);
  const { asset } = useSelector((state) => state.assets);
  const { user } = useSelector((state) => state.user);
  console.log(user?.currency);
  const [newAssetModal, setNewAssetModal] = useState(false);
  const [selectTypeClient, setSelectTypeClient] = useState(0);

  const closeNewAssetModal = () => {
    setNewAssetModal(false);
  };
  const [showAddTags, setShowAddTags] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [tags, setTags] = useState([]);

  // console.log("TRANSAAAAAAAA----------", docByClient);
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedOption, setSelectedOption] = useState({
    "Orden Alfabético": "A-Z", // Valor predeterminado para "OrdenAlfabetico"
    Estado: "Todos", // Valor predeterminado para "Estado"
    Generado: "A-Z", // Valor predeterminado para "Generado"
    Contacto: "Contacto 1", // Valor predeterminado para "Contacto"
  });

  const options = [
    { name: "Orden Alfabético", subOptions: ["A-Z", "Z-A"] },
    {
      name: "Estado",
      subOptions: [
        "Todos",
        "Aprobados",
        "No aprobados",
        "Pagados",
        "Pendiente",
        "Incumplidos",
        "Vencido",
        "Anulados",
      ],
    },
    { name: "Generado", subOptions: ["Mayor a Menos","Menor a Mayor"] },
    { name: "Contacto", subOptions: ["Contacto 1", "Contacto 2"] },
  ];
  const [assets, setAssets] = useState([]);
  const [limit, setLimit] = useState(10);
  const [page,setPage] = useState(0)
  const [totalAssets,setTotalAssets] = useState(null)
  const fn = async () => {
    const response = await dispatch(getAllAssets({
      search: searchTerm,
      limit,
      skip: page * limit,
      sortAlpha: selectedOption["Orden Alfabético"], // Ajuste aquí
      statusFilter: selectedOption.Estado,
      sortQuantity: selectedOption.Generado
    }));
    
    if (response.payload) {
      console.log("resp asset", response);

      setAssets(response.payload.assets);
      setTotalAssets(response.payload.total)
    }
  };
  useEffect(() => {

    fn();
  }, [ user,limit,page,searchTerm,selectedOption]);

  const selectClient = (rowIndex) => {
    setClientSelected((prevItem) => {
      if (prevItem.includes(rowIndex)) {
        return prevItem.filter((i) => i !== rowIndex);
      } else {
        return [...prevItem, rowIndex];
      }
    });
  };
  const [allAssetsInfo ,setAllAssetsInfo] = useState([])

  const selectAllClients = () => {
    if (clientSelected.length === assets.length) {
      // Si todos los clientes están seleccionados, limpiar la selección
      setClientSelected([]);
      setSelectedIds(false);
      setAllAssetsInfo([])
      console.log("a");
    } else {
      // Si no todos los clientes están seleccionados, agregar todos los índices
      setSelectedIds(true);
      const allClientIndexes = assets.map(asset => asset._id);
setAllAssetsInfo(assets)
      console.log(allClientIndexes);
      setClientSelected(allClientIndexes);
    }
  };



  const [editingIndices, setEditingIndices] = useState([]);

  const [clientDataInputs, setClientDataInputs] = useState({
    name: "",
    desc: "",
    unitPrice: "",
    retailPrice: "",
    parameters: [],
  });

  const [inputsEditing, setInputsEditing] = useState({
    name: false,
    desc: false,
    unitPrice: false,
    retailPrice: false,
  });

  const handleDelete = async (assetRef) => {
    await dispatch(
      deleteAssetFromDocs({
        docId: docByClient?.id,
        assetRef,
      })
    );
    await dispatch(
      getOneDocsById({
        docId: docByClient?.id || docByClient?.doc?._id,
      })
    );
  };

  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const handleActions = (rowIndex, transaction) => {
    // dispatch(setClient(client));
    setSelectedRowIndex(selectedRowIndex === rowIndex ? null : rowIndex);
  };

  const [creatingBill, setCreatingBill] = useState(true);

  const searchInputRef = useRef(null);

  // Llama a la función y pasa la referencia
  useFocusShortcut(searchInputRef, "k");

  const handleCloseNewClient = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCreatingBill(false);
      setShowNewClient(false);
      setShowImportAssets(false);
      setIsAnimating(false);
    }, 300);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && newClient) {
        setIsAnimating(true);
        setTimeout(() => {
          setCreatingBill(false);
          setShowNewClient(false);
          setShowImportAssets(false);
          setIsAnimating(false);
        }, 300);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [newClient]);

  const toggleClientSelection = async (clientId) => {
    setSelectedClientIds((prev) =>
      prev.includes(clientId)
        ? prev.filter((id) => id !== clientId)
        : [...prev, clientId]
    );

    console.log("toggling clientId", clientId);
  };

  const tableHeaders = [
    { label: t('code'), key: "code" },
    { label: t('nameOrDescription'), key: "assetDescription" },
    { label: t('supplier'), key: "supplier" },
    { label: t('category'), key: "category" },
    { label: [t("quantity"), t('lastMonth')], key: "quantity" },
    { label: t("generated"), key: "generated" },
    { label: t('maxPrice'), key: "maxPrice" },
    { label: t('minPrice'), key: "minPrice" },
    { label: t('averagePrice'), key: "averagePrice" },
  ];

console.log(allAssetsInfo)

  const renderRow = (row, index) => (
    <tr key={index} className={styles.optionsTr} onClick={() => {
      setCreatingBill(false);
      setShowNewClient(true);
      setNewContact(true);
      dispatch(setAsset(row));
    }}>
      <td>
        <div className={styles.optionsTd}>
          <div className={styles.inputWrapperHover}>
            <input
              type="checkbox"
              name="clientSelected"
              onChange={() => toggleClientSelection(row?.id)}
              onClick={(e) =>{
                e.stopPropagation(
                  selectClient(row._id)
                  
                )
                setAllAssetsInfo((prevState) => {
                  const exists = prevState.some(asset => asset._id === row._id);
                  
                  if (exists) {
                    // Si existe, eliminarlo
                    return prevState.filter(asset => asset._id !== row._id);
                  } else {
                    // Si no existe, agregarlo
                    return [...prevState, row];
                  }
                });
              }}
              checked={clientSelected.includes(row._id)}
            />
            <div className={styles.inputContainer}></div>
          </div>

          <div className={styles.edit}>
            <div
              onClick={() => handleActions(index, row)}
              className={styles.dotsOptions}
            >
              <img src={optionDots} alt="options" />
            </div>
            {selectedRowIndex === index && (
              <div className={styles.optionsPopupContainer}>
                <OptionsPopup
                  close={setSelectedRowIndex}
                  options={[
                    {
                      label: `${t('seeParameters')}  (1828)`,
                      onClick:() => {
                        setCreatingBill(false);
                        setShowNewClient(true);
                        setNewContact(true);
                      }
                    },
                    {
                      label: `${t('seeTransactions')} (1828)`,
                    },
                    {
                      label: t('delete'),
                      onClick: () => {
                        handleDelete(row.assetRef);
                        setSelectedRowIndex(null);
                      },
                    },
                    {
                      label: t('edit'),
                      onClick: () => {
                        setCreatingBill(false);
                        setShowNewClient(true);
                        setNewContact(false);
                        setSelectedRowIndex(null);
                      },
                    },
                  ]}
                />
              </div>
            )}
          </div>
        </div>
      </td>

      <td>{row.code}</td>

      <td>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
          }}
        >
          {" "}
          {console.log('esto es row', row)}
          <img
            src={row.image || imageEmpty}
            alt="Asseto"
            width="50"
            height="50"
          />
          <div>
            {row.name}
            {false && (
              <>
                {row.description?.map((desc, index) => (
                  <div key={index} className={index == 0 && styles.titleInfoTd}>
                    {desc}
                  </div>
                ))}
              </>
            )}

          </div>
        </div>
      </td>
      <td>{row.code}</td>
      <td>
        {row.supplier_name}
        {row.supplier_supplier_address}
      </td>

      <td>
        {row.category ? (
          <>
            cc
            {/* {row.category?.map((cat, index) => (

              <div key={index}>{cat}</div>
            ))} */}
          </>
        ) : null}
      </td>

      <td>{row.quantity}</td>

      <td>
        {row.generated}
        {""} {user?.currency}
      </td>
      <td>
        {row.maxPrice} {""} {user?.currency || "EUR"}
      </td>
      <td>
        {row.minPrice} {""} {user?.currency || "EUR"}
      </td>
      <td>
        {row.averagePrice} {""} {user?.currency || "EUR"}
      </td>

    </tr>
  );

  const toggleSelection = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };


  const [newContactProp, setNewContact] = useState(false);
  // const [selectedOption, setSelectedOption] = useState({});


  const [swiped, setSwiped] = useState(false);
  const [showNewContact, setShowNewContact] = useState(false);

console.log(clientSelected)
  return (
    <PanelTemplate setSwiped={setSwiped} swiped={swiped}>
      <div className={styles.container}>
        <ClientsHeader
          title={`${t('assetManagement')} (${assets?.length})`}
          ref={searchInputRef}
          additionalInfo={
            <>
              {" "}
              <PaginationTables
                totalContacts={totalAssets}
                limit={limit}
                page={page}
                setPage={setPage}
                setLimit={setLimit}
              />
            </>
          }
          // additionalInfoStyles={{
          //   display: "flex",
          //   alignItems: "center",
          //   justifyContent: "space-between",
          //   flexWrap:"wrap"
          // }}
          buttons={[
            {
              label: (
                <>
                  <img src={plusIcon} alt={t('newAsset')}/>
                  {t('newAsset')}
                </>
              ),
              onClick: () => {
                setCreatingBill(false);
                setShowNewClient(true);
                setNewContact(true);
                dispatch(setAsset(null));
              },
            },
            {
              label: <DownloadIcon />,
              headerStyle: { padding: "6px 10px" },
              type: "white",
              onClick: () => setShowImportAssets(true),
            },
            ...(clientSelected.length >= 1
              ? [
                {
                  label: <>{t('delete')}</>,
                  headerStyle: { padding: "6px 10px" },
                  type: "white",
                  onClick: async () => {
                    try {
                      await dispatch(deleteAssets({ clientSelected })).unwrap(); // Espera a que la acción se complete
                      fn(); // Se ejecuta solo después de que deleteAssets termine correctamente
                      setClientSelected([])
                    } catch (error) {
                      console.error("Error eliminando assets:", error);
                    }
                  },
                  
                },
                {
                  label: <>{t('export')}</>,
                  headerStyle: { padding: "6px 10px" },
                  type: "white",
                  onClick: () => {
                    setShowImportAssets(true);
                  },
                },
              ]
              : []),
            // {
            //   label: <DownloadIcon />,
            //   headerStyle: { padding: "6px 10px" },
            //   type: "white",
            //   onClick: () => console.log("Importar datos"),
            // },
          ]}
          searchProps={
            {
              ref: searchInputRef,
              searchTerm: searchTerm,
              setSearchTerm: setSearchTerm,
              // iconRight={pencilSquareIcon}
              // classNameIconRight={styles.searchContainerL}
              // onClickIconRight={() => setIsFilterOpen(true)}
            }
          }
          searchChildren={
            <>
              <div
                style={{ marginLeft: "5px" }}
                className={styles.searchIconsWrappers}
              >
                <img src={KIcon} alt="kIcon" />
              </div>
              <FiltersDropdownContainer
                setSelectedFilters={setSelectedOption}
                selectedFilters={selectedOption}
                options={options}
              />
            </>
          }
        />

        {showImportAssets && (
          <ImportContactsAndAssets
            state={handleCloseNewClient}
            isAnimating={isAnimating}
            text={t('asset')}
            data={clientSelected.length >=1 ? allAssetsInfo : assets}
            quantity={clientSelected.length >=1 ? allAssetsInfo.length : assets.length}
            selectedOption={selectedOption}
          />
        )}
        {newClient && (
          <NewAsset
          setShowNewClient={setShowNewClient}
            setShowAddTags={setShowAddTags}
            setSelectedTags={setSelectedTags}
            selectedTags={selectedTags}
            setTags={setTags}
            tags={tags}
            creatingBill={creatingBill}
            newContactProp={newContactProp}
            setShowNewContact={setShowNewContact}
            showNewContact={showNewContact}
            showAddTags={showAddTags}
            limit={limit}
            page={page}
            searchTerm={searchTerm}
            fn={fn}
          />
        )}

        {assets?.length == 0 ? (
          <SkeletonScreen
            labelText={t('noAssetFound')}
            helperText={t('yourAssetsListedHere')}
            showInput={true}
            enableLabelClick={false}
          />
        ) : (
          <DynamicTable
            columns={tableHeaders}
            // data={docByClient?.doc?.totalData?.assetList || assets}
            data={assets}
            renderRow={renderRow}
            selectedIds={clientSelected}
            onSelectAll={selectAllClients}
            onSelect={toggleSelection}
          />
        )}

       
        {/* {newAssetModal && (
          <ModalTemplate
            onClick={closeNewAssetModal}
            isAnimating={isAnimating}
          >
            <div className={styles.allAssetC}>
              <form className={styles.formAllAsset}>
                <EditableInput
                  label={"Nombre completo"}
                  nameInput={"nombre"}
                  placeholderInput={clientData.clientName || "yeremi"}
                  isEditing={inputsEditing.name}
                  value={clientData.clientName || clientDataInputs.name}
                  onChange={(e) => {
                    setClientDataInputs({
                      ...clientDataInputs,
                      name: e.target.value,
                    });
                    handleClientData("clientName", e.target.value);
                  }}
                  onClick={() =>
                    setInputsEditing((prev) => ({
                      ...prev,
                      name: !prev.name,
                    }))
                  }
                >
                  <div
                    className={`
                    ${styles.typeClient}
                    ${inputsEditing.name
                        ? styles.typeClientActivate
                        : styles.typeClientDisabled
                      }
                      `}
                  >
                    <button
                      className={selectTypeClient == 0 && styles.selected}
                      onClick={() => setSelectTypeClient(0)}
                      type="button"
                      disabled={!inputsEditing.name}
                    >
                      Proveedor{inputsEditing.name ? "enable" : "disable"}
                    </button>
                    <button
                      className={selectTypeClient == 1 && styles.selected}
                      onClick={() => setSelectTypeClient(1)}
                      type="button"
                      disabled={!inputsEditing.name}
                    >
                      Cliente
                    </button>
                  </div>
                </EditableInput>

                <EditableInput
                  label={"Descripción"}
                  nameInput={"description"}
                  placeholderInput={
                    "Especifica las características del artículo"
                  }
                  isEditing={inputsEditing.desc}
                  value={clientDataInputs.desc}
                  type={"textarea"}
                  onChange={(e) =>
                    setClientDataInputs({
                      ...clientDataInputs,
                      desc: e.target.value,
                    })
                  }
                  onClick={() =>
                    setInputsEditing((prev) => ({
                      ...prev,
                      desc: !prev.desc,
                    }))
                  }
                />

                <label>
                  <p>Proveedor por defecto</p>
                  <div>
                    <input type="checkbox" />
                    <span>
                      Marca la casilla si tu eres el dueño de este activo
                    </span>
                  </div>
                  <input
                    type="text"
                    placeholder="Busca y selecciona proveedores"
                  />
                </label>
                <EditableInput
                  label={"Retail Price (PVP)"}
                  nameInput={"retailPrice"}
                  placeholderInput={"0.0"}
                  // isEditing={inputsEditing.floorPrice}
                  isEditing={true}
                  value={clientDataInputs.retailPrice}
                  options={false}
                  onChange={(e) =>
                    setClientDataInputs({
                      ...clientDataInputs,
                      retailPrice: e.target.value,
                    })
                  }
                  onClick={() =>
                    setInputsEditing((prev) => ({
                      ...prev,
                      retailPrice: !prev.retailPrice,
                    }))
                  }
                />
                <label className={styles.impuestos}>
                  <div>
                    <p>Impuesto</p>
                  </div>
                  <button type="button">Añadir impuesto</button>
                  <div className={styles.percent}>
                    <span>21.00%</span>
                    <div>Editar</div>
                  </div>
                </label>
                <label className={styles.sku}>
                  <div>
                    <p># (SKU)</p>
                  </div>
                  <div className={styles.autogenerated}>
                    <span>Autogenerado</span>
                    <div>Editar</div>
                  </div>
                  <input type="text" placeholder="#" />
                </label>
                <ParametersLabel
                  parameters={clientDataInputs.parameters}
                  setClientDataInputs={setClientDataInputs}
                  editingIndices={editingIndices}
                  setEditingIndices={setEditingIndices}
                  addUnit={true}
                />

                <Tags direction={"column"} />
              </form>
            </div>
            <ProfileModalTemplate />
          </ModalTemplate>
        )} */}
        {showNewContact && (
          <NewContact
            setShowNewContact={setShowNewContact}
            showNewContact={showNewContact}
          />
        )}
      </div>
    </PanelTemplate>
  );
};

export default Assets;
