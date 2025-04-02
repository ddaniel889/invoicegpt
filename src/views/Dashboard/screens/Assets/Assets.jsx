import React, { useEffect, useRef, useState } from "react";
import styles from "./Assets.module.css";
import plusIcon from "../../assets/Plus Icon.svg";
import optionDots from "../../assets/optionDots.svg";
import { useTranslation } from "react-i18next";
import LastTransactions from "../../components/LastTransactions/LastTransactions";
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
import NewTag from "../../components/NewTag/NewTag";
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
const Assets = () => {
  const { t } = useTranslation("clients");
  const dispatch = useDispatch();
  const location = useLocation();
  const [showSidebar, setShowSidebar] = useState(false);
  const [search, setSearch] = useState("");
  const [clientSelected, setClientSelected] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showImportAssets, setShowImportAssets] = useState(
    location.state?.showImport || false
  );
  // const [showImportAssets, setShowImportAssets] = useState(false);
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

  const [assets, setAssets] = useState([]);
  const [limit, setLimit] = useState(10);
  const [page,setPage] = useState(0)
  const [totalAssets,setTotalAssets] = useState(null)
  const fn = async () => {
    const response = await dispatch(getAllAssets({search: searchTerm,limit,skip:page*limit }));

    if (response.payload) {
      console.log("resp asset", response);

      setAssets(response.payload.assets);
      setTotalAssets(response.payload.total)
    }
  };
  useEffect(() => {

    fn();
  }, [ user,limit,page,searchTerm]);

  const selectClient = (rowIndex) => {
    setClientSelected((prevItem) => {
      if (prevItem.includes(rowIndex)) {
        return prevItem.filter((i) => i !== rowIndex);
      } else {
        return [...prevItem, rowIndex];
      }
    });
  };

  const selectAllClients = () => {
    if (clientSelected.length === tableData.length) {
      // Si todos los clientes están seleccionados, limpiar la selección
      setClientSelected([]);
      setSelectedIds(false);
      console.log("a");
    } else {
      // Si no todos los clientes están seleccionados, agregar todos los índices
      setSelectedIds(true);
      const allClientIndexes = tableData.map((_, index) => index); // Crear un arreglo con los índices
      console.log(allClientIndexes);
      setClientSelected(allClientIndexes);
    }
  };

  // const selectAllClients = () => {
  //   if (clientSelected.length === clients.length) {
  //     // Si ya hay clientes seleccionados, limpiar la selección
  //     setClientSelected([]);
  //   } else {
  //     // Si no hay clientes seleccionados, agregar todos los índices
  //     const allClientIndexes = tableData.map((_, index) => index); // Crear un arreglo con los índices
  //     setClientSelected(allClientIndexes);
  //   }
  // };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const formatCardNumber = (value) => {
    return value.replace(/\D/g, "").replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const formatPhoneNumber = (phoneNumber) => {
    return phoneNumber.replace(/(\+\d{2})(\d{3})(\d{3})(\d{3})/, "$1 $2 $3 $4");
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
    // console.log("allClients", allClients);
    // let singleUser = allClients[0];
    // const response = await dispatch(
    //   getEmailsByQuery({
    //     userId: singleUser?.id || 'randomId',
    //     email: singleUser.tokenEmail,
    //     password: singleUser.tokenPassword,
    //     query: singleUser.emailQueries,
    //     tokenGpt: singleUser.tokenGPT,
    //     logs: [],
    //     ftpData: {
    //       host: singleUser.host,
    //       port: singleUser.port,
    //       user: singleUser.tokenUser,
    //       password: singleUser.tokenUserPassword,
    //     },
    //   })
    // );
    // console.log('RESPONSE==', response);
  };

  const tableHeaders = [
    { label: "Código", key: "code" },
    { label: "Nombre o Descripción", key: "assetDescription" },
    { label: "Proveedor", key: "supplier" },
    { label: "Categoría", key: "category" },
    { label: ["Cantidad", "(Último mes)"], key: "quantity" },
    { label: "Generado", key: "generated" },
    { label: "Precio máximo", key: "maxPrice" },
    { label: "Precio mínimo", key: "minPrice" },
    { label: "Precio medio", key: "averagePrice" },
  ];

  const tableData = [
    {
      id: "1", // Añadido ID único para cada fila
      imageUrl: "", // URL de imagen del asseto
      code: "9172389", // Código del asseto
      assetDescription: ["Articulo 1", "Descripción"], // Descripción del asseto (puede ser un array)
      supplier: ["Aythen", "Email address, Phone number, Zip code"], // Proveedor
      category: ["Gasto", "Gastos Operativos"], // Categoría
      quantity: 1, // Cantidad
      generated: 2, // Generado
      maxPrice: 8, // Precio máximo
      minPrice: 0, // Precio mínimo
      averagePrice: 0, // Precio promedio
      state: ["aprobado"],
    },
    {
      id: "2", // Añadido ID único para cada fila
      imageUrl: "", // URL de imagen del asseto
      code: "9172389", // Código del asseto
      assetDescription: ["Brticulo 2", "Descripción"], // Descripción del asseto
      supplier: ["Aythen", "Email address, Phone number, Zip code"], // Proveedor
      category: ["Gasto", "Gastos Operativos"], // Categoría
      quantity: 2, // Cantidad
      generated: 3, // Generado
      maxPrice: 2, // Precio máximo
      minPrice: 0, // Precio mínimo
      averagePrice: 0, // Precio promedio
      state: ["no aprobado"],
    },
    {
      id: "3", // Añadido ID único para cada fila
      imageUrl: "", // URL de imagen del asseto
      code: "9172389", // Código del asseto
      assetDescription: ["Crticulo 3", "Descripción"], // Descripción del asseto
      supplier: ["Aythen", "Email address, Phone number, Zip code"], // Proveedor
      category: ["Gasto", "Gastos Operativos"], // Categoría
      quantity: 3, // Cantidad
      generated: 4, // Generado
      maxPrice: 0, // Precio máximo
      minPrice: 0, // Precio mínimo
      averagePrice: 0, // Precio promedio
      state: ["aprobado"],
    },
  ];
console.log("aaaaaaaaaaaaaaaaaaaaaaa",asset)
  const renderRow = (row, index, onSelect) => (
    <tr key={index} className={styles.optionsTr} onClick={() => {
      setCreatingBill(false);
      setShowNewClient(true);
      setNewContact(true);
      dispatch(setAsset(row));
    }}>
      {/* Checkbox */}
      <td>
        <div className={styles.optionsTd}>
          <div className={styles.inputWrapperHover}>
            <input
              type="checkbox"
              name="clientSelected"
              onChange={() => toggleClientSelection(row?.id)}
              onClick={() => selectClient(index)}
              checked={clientSelected.includes(index)}
            />
            <div className={styles.inputContainer}></div>
          </div>

          <div className={styles.edit}>
            {/* <a href="#">Editar</a> */}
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
                      label: "Ver Parámetros  (1828)",
                      onClick:() => {
                        setCreatingBill(false);
                        setShowNewClient(true);
                        setNewContact(true);
                      }
                    },
                    {
                      label: "Ver Transacciones (1828)",
                    },
                    {
                      label: "Eliminar",
                      onClick: () => {
                        handleDelete(row.assetRef);
                        setSelectedRowIndex(null);
                      },
                    },
                    {
                      label: "Editar",
                      onClick: () => {
                        setCreatingBill(false);
                        setShowNewClient(true);
                        setNewContact(false);
                        setSelectedRowIndex(null);
                      },
                    },
                    // Puedes agregar más opciones aquí
                  ]}
                />
              </div>
            )}
          </div>
        </div>
      </td>

      {/* Imagen del asseto */}
      <td>{row.code}</td>

      {/* Descripción del asseto */}
      <td>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
          }}
        >
          {" "}
          <img
            src={row.imageUrl || imageEmpty}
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
      {/* Proveedor */}
      <td>
        {/* {row.supplier?.map((info, index) => (
          <div key={index} className={index == 0 && styles.titleInfoTd}>
            {info}
          </div>
        ))} */}
        {row.supplier_name}
        {row.supplier_supplier_address}
      </td>

      {/* Categoría */}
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

      {/* Cantidad */}
      <td>{row.quantity}</td>

      {/* Precios */}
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

      {/* <td className={styles.actions}>
        <div className={styles.transacciones}>
          <a href="#">Ver</a>
        </div>
      </td> */}
    </tr>
  );

  const toggleSelection = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const selectAll = () => {
    setSelectedIds(
      selectedIds.length === tableData.length
        ? []
        : tableData.map((_, index) => index)
    );
  };

  const [newContactProp, setNewContact] = useState(false);
  // const [selectedOption, setSelectedOption] = useState({});
  const [selectedOption, setSelectedOption] = useState({
    "Orden Alfabético": "A-Z", // Valor predeterminado para "Orden Alfabético"
    Estado: "Todos", // Valor predeterminado para "Estado"
    Generado: "Todos", // Valor predeterminado para "Generado"
    Contacto: "Contacto 1", // Valor predeterminado para "Contacto"
  });


  const [swiped, setSwiped] = useState(false);
  const [showNewContact, setShowNewContact] = useState(false);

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
    { name: "Generado", subOptions: ["0", "1", "2"] },
    { name: "Contacto", subOptions: ["Contacto 1", "Contacto 2"] },
  ];

  return (
    <PanelTemplate setSwiped={setSwiped} swiped={swiped}>
      <div className={styles.container}>
        <ClientsHeader
          title={"Gestión de Activos (X)"}
          ref={searchInputRef}
          buttons={[
            {
              label: (
                <>
                  <img src={plusIcon} alt="Nuevo cliente" />
                  Nuevo Activo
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
            ...(selectedClientIds.length >= 1
              ? [
                {
                  label: <>Eliminar</>,
                  headerStyle: { padding: "6px 10px" },
                  type: "white",
                  onClick: () => {
                    setShowImportContacts(true);
                  },
                },
                {
                  label: <>Exportar</>,
                  headerStyle: { padding: "6px 10px" },
                  type: "white",
                  onClick: () => {
                    setShowImportContacts(true);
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
                 <PaginationTables 
        totalContacts={totalAssets} 
        limit={limit} 
        page={page} 
        setPage={setPage} 
        setLimit={setLimit} 
      />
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
            text="assets"
            data={tableData}
            quantity={tableData.length}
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
        {/* {showAddTags && (
          <NewTag
            setShowNewTagModal={setShowAddTags}
            setSelectedTags={setSelectedTags}
            selectedTags={selectedTags}
            setTags={setTags}
            tags={tags}
          />
        )} */}
        {/* {docByClient?.doc?.totalData?.assetList.length == 0 ? ( */}
        {assets?.length == 0 ? (
          <SkeletonScreen
            labelText="No se han encontrado assetos ni servicios"
            helperText="Todos tus activos estarán listados aquí."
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

        {showModal && (
          <LastTransactions setShowModal={setShowModal} showModal={showModal} />
        )}
        {newAssetModal && (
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
        )}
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
