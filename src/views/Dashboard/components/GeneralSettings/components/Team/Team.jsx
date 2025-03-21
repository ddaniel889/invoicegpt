import React, { useRef, useState } from "react";
import Button from "../../../Button/Button";
import styles from "./Team.module.css";
import SearchIconWithIcon from "../../../SearchIconWithIcon/SearchIconWithIcon";
import KIcon from "../../../../assets/KIcon.svg";
import useFocusShortcut from "../../../../../../utils/useFocusShortcut";
import { ReactComponent as RedTrash } from "../../../../assets/redTrash.svg";

import { ReactComponent as TeamGreenIcon } from "../../../../assets/TeamGreenIcon.svg";
import { ReactComponent as PencilEdit } from "../../../../assets/pencilEdit.svg";
import ModalBlackBgTemplate from "../../../ModalBlackBgTemplate/ModalBlackBgTemplate";
import CustomDropdown from "../../../CustomDropdown/CustomDropdown";
import HeaderCard from "../../../HeaderCard/HeaderCard";
import { ReactComponent as GreenStarIcon } from "../../../../assets/GreenStarIcon.svg";
import { ReactComponent as SearchGray } from "../../../../assets/searchGray.svg";
import { ReactComponent as AddGrayIcon } from "../../../../assets/AddGrayIcon.svg";
import DeleteButton from "../../../DeleteButton/DeleteButton";
const Team = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showInvitation, setShowInvitation] = useState(false);
  const [accessType, setAccessType] = useState("Colaborador");
  const [timeZone, setTimeZone] = useState("");
  const [availability, setAvailability] = useState("");
  const searchInputRef = useRef();
  useFocusShortcut(searchInputRef, "k");
  const close = () => {
    setShowInvitation(false);
  };
  const accounts = [
    {
      id: 0,
      name: "",
      email: "info@aythen.com",
      typeAccount: "Admin",
      access: "Acceso Restringido",
      state: "pending",
    },
    {
      id: 1,
      name: "Aythen",
      email: "info@aythen.com",
      typeAccount: "Admin",
      access: "Acceso Completo",
    },
    {
      id: 2,
      name: "Aythen",
      email: "info@aythen.com",
      typeAccount: "Colaborador",
      access: "Sin Acceso",
    },
  ];

  const getAccessClass = (access) => {
    switch (access) {
      case "Acceso Restringido":
        return styles.restricted;
      case "Acceso Completo":
        return styles.full;
      case "Sin Acceso":
        return styles.noAccess;
      default:
        return "";
    }
  };

  const [image, setImage] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => setImage(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleButtonClick = () => {
    document.getElementById("fileInput").click();
  };

  return (
    <div className={styles.teamContainer}>
      <p>Equipo</p>
      <div className={styles.colaboratorsContainer}>
        <div className={styles.inputWrapper}>
          <TeamGreenIcon />
          <input type="text" />
        </div>

        <Button
          headerStyle={{ borderRadius: "999px" }}
          action={() => setShowInvitation(true)}
        >
          Invitar
        </Button>
      </div>

      <div className={styles.yourAccountInfo}>
        <div className={styles.initial}>A</div>
        <div className={styles.info}>
          <div className={styles.row}>
            <strong>Tú</strong>
          </div>
          <div className={styles.row}>
            <p>Superadmin</p>
          </div>
        </div>
      </div>

      <SearchIconWithIcon
        ref={searchInputRef}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        stylesComponent={{ padding: "0" }}
        // iconRight={
        //   userFilters &&
        //   Object.keys(userFilters).length > 0 &&
        //   hasActiveFilters
        //     ? filterIconGreen
        //     : filterIcon
        // }
        classNameIconRight={styles.searchContainerL}
        // onClickIconRight={() => setIsFilterOpen(true)}
      >
        <img
          src={KIcon}
          alt="filterIcon"
          className={styles.searchContainerIcon}
        />
      </SearchIconWithIcon>

      <div className={styles.accounts}>
        {accounts.map((account) => (
          <div key={account.id} className={styles.account}>
            <div className={styles.container}>
              <div className={styles.initial}>A</div>
              <div className={styles.infoAccount}>
                <div className={styles.row}>
                  <p>{account.email}</p>{" "}
                  {account.state && (
                    <span className={styles.state}>{account.state}</span>
                  )}
                </div>
                <div className={styles.row}>
                  <p>{account.typeAccount}</p>
                  <p
                    className={`${styles.access} ${getAccessClass(account.access)}`}
                  >
                    {account.access}
                  </p>
                </div>
              </div>
            </div>
            <PencilEdit />
          </div>
        ))}
      </div>
      {showInvitation && (
        <ModalBlackBgTemplate close={close}>
          <HeaderCard
            title={"example@email.com + 10 more"}
            setState={setShowInvitation}
          >
            <div className={styles.initial}>A</div>
            aythen
            <Button type="white">
              Fusionar Plan
              <GreenStarIcon />{" "}
            </Button>
            <Button>Guardar</Button>
            <Button>Invitar</Button>
          </HeaderCard>
          <div className={styles.teamInvitation}>
            <div className={styles.row}>
              <p>Acceso</p>
              <div>
                {" "}
                <CustomDropdown
                  options={[
                    "Colaborador",
                    "admin",
                    "superadmin",
                    "Colaborador",
                  ]}
                  placeholder={"lajks"}
                  selectedOption={accessType}
                  setSelectedOption={setAccessType}
                />
              </div>
            </div>
            <span>
              Solicita acceso para la aprobación/anulación de documentos y
              modificación de estados.
            </span>
            <span>
              Permite la aprobación/anulación de documentos y modificación de
              estados.
            </span>
            <p>
              Elige la carpeta donde se almacenarán los documentos. Todos los
              usuarios con permisos en esa ubicación podrán acceder a ellos.
            </p>

            <div className={styles.inputWrapper}>
              <SearchGray />
              <input type="text" placeholder="/NombredelaCuenta" />
              <Button headerStyle={{ fontSize: "13px", background: "#4F5660" }}>
                Seleccionar Ubicación
              </Button>
            </div>

            <div className={styles.optionsTeamInvitation}>
              <div className={styles.option}>
                <input type="checkbox" />
                <span>Acceso para borrar documentos</span>
              </div>
              <div className={styles.option}>
                <input type="checkbox" />
                <span>Acceso para subir documentos</span>
              </div>
              <div className={styles.option}>
                <input type="checkbox" />
                <span>Acceso para editar documentos</span>
              </div>
              <div className={styles.option}>
                <input type="checkbox" />
                <span>Acceso para crear documentos</span>
              </div>

              <div className={styles.access}>
                <div className={styles.advance}>Acceso Avanzado</div>
                <div className={styles.full}>Acceso Completo</div>
                <div className={styles.restricted}>Acceso Restringido</div>
                <div className={styles.noAccess}>Sin Acceso</div>
              </div>

              <div className={styles.option}>
                <label className={styles.toggleSwitch}>
                  <input type="checkbox" />
                  <span className={styles.slider}></span>
                </label>
                <p>Sincronizar Automatizaciones</p>
              </div>

              <div className={styles.option}>
                <input type="checkbox" />
                <span>Acceso para borrar automatizaciones</span>
              </div>
              <div className={styles.option}>
                <input type="checkbox" />
                <span>Acceso para editar automatizaciones</span>
              </div>
              <div className={styles.option}>
                <input type="checkbox" />
                <span>Acceso para crear automatizaciones</span>
              </div>

              <div className={styles.option}>
                <label className={styles.toggleSwitch}>
                  <input type="checkbox" />
                  <span className={styles.slider}></span>
                </label>
                <p>Sincronizar Contactos</p>
              </div>

              <div className={styles.option}>
                <input type="checkbox" />
                <span>Acceso para borrar/ editar y crear contactos</span>
              </div>

              <div className={styles.option}>
                <label className={styles.toggleSwitch}>
                  <input type="checkbox" />
                  <span className={styles.slider}></span>
                </label>
                <p>Sincronizar Activos</p>
              </div>

              <div className={styles.option}>
                <input type="checkbox" />
                <span>Acceso para borrar/ editar y crear activos</span>
              </div>

              <div className={styles.option}>
                <label className={styles.toggleSwitch}>
                  <input type="checkbox" />
                  <span className={styles.slider}></span>
                </label>
                <p>Sincronizar Descuentos</p>
              </div>

              <div className={styles.option}>
                <input type="checkbox" />
                <span>Acceso para borrar/ editar y crear descuentos</span>
              </div>

              <div className={styles.option}>
                <label className={styles.toggleSwitch}>
                  <input type="checkbox" />
                  <span className={styles.slider}></span>
                </label>
                <p>Sincronizar Impuestos</p>
              </div>

              <div className={styles.option}>
                <input type="checkbox" />
                <span>
                  Acceso para borrar/ editar y crear tipos de impuestos
                </span>
              </div>
            </div>

            <div className={styles.timeTeamInvitation}>
              <div>
                <div className={styles.row}>
                  <p>Horario de Trabajo</p>

                  <div className={styles.option}>
                    <label className={styles.toggleSwitch}>
                      <input type="checkbox" />
                      <span className={styles.slider}></span>
                    </label>
                  </div>
                </div>
                <span>
                  Asegura el cumplimiento de la normativa de registro de jornada
                  de los empleados.
                </span>
              </div>

              <div>
                <p>Zona Horaria</p>
                <CustomDropdown
                  options={[
                    "(GMT+02:00) Hora de Europa central - Madrid",
                    "(GMT+02:00) Hora de Europa central - Madrid",
                    "(GMT+02:00) Hora de Europa central - Madrid",
                    "(GMT+02:00) Hora de Europa central - Madrid",
                    "(GMT+02:00) Hora de Europa central - Madrid",
                  ]}
                  selectedOption={timeZone}
                  setSelectedOption={setTimeZone}
                />
              </div>
              <div>
                <p>Disponibilidada</p>
                <CustomDropdown
                  options={[
                    "Repetir semanalmente",
                    "Repetir semanalmente",
                    "Repetir semanalmente",
                    "Repetir semanalmente",
                    "Repetir semanalmente",
                  ]}
                  selectedOption={availability}
                  setSelectedOption={setAvailability}
                />
              </div>
            </div>

            <div className={styles.days}>
              <div className={styles.row}>
                <span>Lunes</span>
                <div>
                  <CustomDropdown options={["9:00", "9:00", "9:00", "9:00"]} />
                  <CustomDropdown options={["9:00", "9:00", "9:00", "9:00"]} />
                  <div className={styles.addBtn}>
                    <AddGrayIcon />
                  </div>
                </div>
              </div>
              <div className={styles.row}>
                <span>Martes</span>
                <div>
                  <span>No disponible</span>
                  <div className={styles.addBtn}>
                    <AddGrayIcon />
                  </div>
                </div>
              </div>
              <div className={styles.row}>
                <span>Miércoles</span>
                <div>
                  <span>No disponible</span>
                  <div className={styles.addBtn}>
                    <AddGrayIcon />
                  </div>
                </div>
              </div>
              <div className={styles.row}>
                <span>Jueves</span>
                <div>
                  <span>No disponible</span>
                  <div className={styles.addBtn}>
                    <AddGrayIcon />
                  </div>
                </div>
              </div>
              <div className={styles.row}>
                <span>Viernes</span>
                <div>
                  <span>No disponible</span>
                  <div className={styles.addBtn}>
                    <AddGrayIcon />
                  </div>
                </div>
              </div>
              <div className={styles.row}>
                <span>Sábado</span>
                <div>
                  <span>No disponible</span>
                  <div className={styles.addBtn}>
                    <AddGrayIcon />
                  </div>
                </div>
              </div>
              <div className={styles.row}>
                <span>Domingo</span>
                <div>
                  <span>No disponible</span>
                  <div className={styles.addBtn}>
                    <AddGrayIcon />
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.holidays}>
              <div className={styles.holidaysHeader}>
                <div>
                  <p>Festivos</p>
                  <span>
                    Configura y gestiona los días festivos conforme a la
                    normativa laboral de la empresa.
                  </span>
                </div>
                <div className={styles.selectHolidays}>
                  <CustomDropdown options={["9:00", "9:00", "9:00", "9:00"]} />{" "}
                  -{" "}
                  <CustomDropdown options={["9:00", "9:00", "9:00", "9:00"]} />
                  <Button
                    type="white"
                    headerStyle={{
                      borderRadius: "999px",
                      fontSize: "13px",
                      padding: "7px",
                    }}
                  >
                    Añadir
                  </Button>
                  <div className={styles.addBtn}>
                    <AddGrayIcon />
                  </div>
                </div>
              </div>
              <p>Usar festivos guardados</p>
              <div className={styles.tagHolidaysContainer}>
                <div className={styles.tagHoliday}>
                  25 Dec 2025 - 02 Ene 2026
                  <DeleteButton />
                </div>
                <div className={styles.tagHoliday}>
                  25 Dec 2025 - 02 Ene 2026
                  <DeleteButton />
                </div>
              </div>
            </div>

            <div className={styles.signature}>
              <div>
                <p>Firma Digital</p>
                <span>Configura la firma digital del invitado</span>
              </div>
              <input
                id="fileInput"
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleFileChange}
              />
              <div>
                <div className={styles.signatureContainer}>
                  {image ? (
                  <>
                    <img
                      src={image}
                      alt="Firma Digital"
                      className={styles.signatureImage}
                    />
                    <div className={styles.DeleteButtonContainer}>
                    <DeleteButton action={() => setImage(null)}/>
                    </div>
                    </>

                  ) : (
                    <Button action={handleButtonClick} type="white" headerStyle={{borderRadius:"999px"}}>Añadir</Button>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className={styles.deleteContact}>
              <RedTrash className={styles.icon} /> Eliminar Acceso
            </div>
        </ModalBlackBgTemplate>
      )}
    </div>
  );
};

export default Team;
