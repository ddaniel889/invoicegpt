import SearchIconWithIcon from "../../../components/SearchIconWithIcon/SearchIconWithIcon";
import { ReactComponent as ImageGenerationIcon } from "../assets/image-generation.svg";
import { ReactComponent as AbcIcon } from "../assets/menu/capacities-ABC-icon.svg";
import { ReactComponent as TableSuggestionsIcon } from "../assets/menu/capacities-table-suggestions-icon.svg";
import { ReactComponent as DocumentIcon } from "../assets/menu/capacities-document-icon.svg";
import { ReactComponent as BillableDocumentIcon } from "../assets/menu/capacities-billable-document-icon.svg";
import { ReactComponent as PresentationIcon } from "../assets/menu/capacities-presentation-icon.svg";
import { ReactComponent as FormIcon } from "../assets/menu/capacities-form-icon.svg";
import { ReactComponent as MindmapIcon } from "../assets/menu/capacities-mindmap-icon.svg";
import { ReactComponent as GraphIcon } from "../assets/menu/capacities-graph-icon.svg";
import { ReactComponent as ScenarioSimulationIcon } from "../assets/menu/capacities-scenarioSimulation-icon.svg";
import { ReactComponent as ImageIcon } from "../assets/menu/capacities-image-icon.svg";
import { ReactComponent as VideoIcon } from "../assets/menu/capacities-video-icon.svg";
import { ReactComponent as LipsyncIcon } from "../assets/menu/capacities-lipsync-icon.svg";
import { ReactComponent as TextToSpeechIcon } from "../assets/menu/capacities-text-to-speech-icon.svg";
import { ReactComponent as SpeechToTextIcon } from "../assets/menu/capacities-speech-to-text-icon.svg";
import { ReactComponent as TranslationIcon } from "../assets/menu/capacities-translation-icon.svg";
import { ReactComponent as ContactIcon } from "../assets/menu/capacities-contact-icon.svg";
import { ReactComponent as SentimentAnalysisIcon } from "../assets/menu/capacities-sentiment-analysis-icon.svg";
import { ReactComponent as AutomateIcon } from "../assets/menu/capacities-automate-icon.svg";
import { ReactComponent as AssetIcon } from "../assets/menu/capacities-asset-icon.svg";
import { ReactComponent as AppIcon } from "../assets/menu/capacities-app-icon.svg";
import { ReactComponent as CodeIcon } from "../assets/menu/capacities-code-icon.svg";
import { ReactComponent as AvatarIcon } from "../assets/menu/capacities-avatar-icon.svg";
import { ReactComponent as MusicIcon } from "../assets/menu/capacities-music-icon.svg";
import { ReactComponent as LogoIcon } from "../assets/menu/capacities-logo-icon.svg";
import styles from "../ChatMenu.module.css";
import KIcon from "../../../assets/KIcon.svg";
import { useRef, useState, useEffect } from "react";


const ChatMenuCapacities = ({ setState, closeMenu, handleNavigationWithAgent, searchIncluded = true, searchValue = '', onCapacityItemClick, selectedAgent }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const searchInputRef = useRef(null);
    console.log('selectedAgent',selectedAgent)
    
    // Efecto para hacer foco automático en el input de búsqueda cuando se carga el componente
    useEffect(() => {
        if (searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, []);

    // Función para filtrar los elementos basado en el modo de búsqueda
    const getFilteredItems = () => {
        const searchQuery = searchIncluded ? searchTerm : searchValue;
        
        if (!searchQuery.trim()) {
            return capacityItems;
        }

        return capacityItems.filter(item => {
            if (searchIncluded) {
                // Modo con SearchIconWithIcon: busca solo en label
                return item.label.toLowerCase().includes(searchQuery.toLowerCase());
            } else {
                // Modo sin SearchIconWithIcon: busca en label y description
                return item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       item.description.toLowerCase().includes(searchQuery.toLowerCase());
            }
        });
    };
    
    // Función para obtener los capacityItems con enable basado en selectedAgent.tools
    const getCapacityItems = () => {
        const baseCapacityItems = [
            {
                id: 'ocrWriting',
                icon: AbcIcon,
                label: 'ORC para escritura',
                description: 'Reconocimiento óptico de caracteres para convertir texto de imágenes',
                prompt: 'Quiero crear un ORC para escritura',
                enable: true
            },
            {
                id: 'tableSuggestions',
                icon: TableSuggestionsIcon,
                label: 'Sugerencias de Tablas',
                description: 'Genera sugerencias inteligentes para estructurar datos en tablas',
                prompt: 'Quiero crear un Sugerencias de Tablas',
                enable: true
            },
            {
                id: 'document',
                icon: DocumentIcon,
                label: 'Documento',
                description: 'Crea documentos profesionales con formato automático',
                prompt: 'Quiero crear un Documento',
                enable: true
            },
            {
                id: 'billableDocument',
                icon: BillableDocumentIcon,
                label: 'Documento Facturable',
                description: 'Genera documentos de facturación y cobros automáticamente',
                prompt: 'Quiero crear un Documento Facturable',
                enable: true
            },
            {
                id: 'presentation',
                icon: PresentationIcon,
                label: 'Presentación',
                description: 'Crea presentaciones dinámicas con diapositivas profesionales',
                prompt: 'Quiero crear un Presentación',
                enable: true
            },
            {
                id: 'form',
                icon: FormIcon,
                label: 'Formulario',
                description: 'Diseña formularios interactivos para recopilar información',
                prompt: 'Quiero crear un Formulario',
                enable: true
            },
            {
                id: 'mindmap',
                icon: MindmapIcon,
                label: 'Mindmap',
                description: 'Organiza ideas y conceptos en mapas mentales visuales',
                prompt: 'Quiero crear un Mindmap',
                enable: true
            },
            {
                id: 'graph',
                icon: GraphIcon,
                label: 'Gráfica',
                description: 'Visualiza datos con gráficos y diagramas personalizados',
                prompt: 'Quiero crear un Gráfica',
                enable: true
            },
            {
                id: 'scenarioSimulation',
                icon: ScenarioSimulationIcon,
                label: 'Simulación de Escenarios',
                description: 'Simula diferentes escenarios y analiza resultados potenciales',
                prompt: 'Quiero crear un Simulación de Escenarios',
                enable: true
            },
            {
                id: 'predictions',
                icon: ScenarioSimulationIcon,
                label: 'Predicciones',
                description: 'Analiza tendencias y genera predicciones basadas en datos',
                prompt: 'Quiero crear un Predicciones',
                enable: true
            },
            {
                id: 'image',
                icon: ImageIcon,
                label: 'Imagen',
                description: 'Genera imágenes personalizadas usando inteligencia artificial',
                prompt: 'Quiero crear un Imagen',
                enable: true
            },
            {
                id: 'video',
                icon: VideoIcon,
                label: 'Vídeo',
                description: 'Crea videos dinámicos con animaciones y efectos visuales',
                prompt: 'Quiero crear un Vídeo',
                enable: true
            },
            {
                id: 'lipsync',
                icon: LipsyncIcon,
                label: 'Lip Sync',
                description: 'Sincroniza audio con movimiento de labios de forma natural',
                prompt: 'Quiero crear un Lip Sync',
                enable: true
            },
            {
                id: 'textToSpeech',
                icon: TextToSpeechIcon,
                label: 'Text-to-Speech',
                description: 'Convierte texto en audio con voces naturales',
                prompt: 'Quiero crear un Text-to-Speech',
                enable: true
            },
            {
                id: 'speechToText',
                icon: SpeechToTextIcon,
                label: 'Speech-to-Text',
                description: 'Transcribe audio y voz a texto con alta precisión',
                prompt: 'Quiero crear un Speech-to-Text',
                enable: true
            },
            {
                id: 'translation',
                icon: TranslationIcon,
                label: 'Traducción',
                description: 'Traduce contenido entre múltiples idiomas automáticamente',
                prompt: 'Quiero crear un Traducción',
                enable: true
            },
            {
                id: 'sentimentAnalysis',
                icon: SentimentAnalysisIcon,
                label: 'Análisis de Sentimiento',
                description: 'Analiza emociones y sentimientos en textos y comentarios',
                prompt: 'Quiero crear un Análisis de Sentimiento',
                enable: true
            },
            {
                id: 'contact',
                icon: ContactIcon,
                label: 'Contacto',
                description: 'Gestiona y organiza información de contactos y clientes',
                prompt: 'Quiero crear un Contacto',
                enable: true
            },
            {
                id: 'automation',
                icon: AutomateIcon,
                label: 'Automatización',
                description: 'Automatiza tareas repetitivas y flujos de trabajo',
                prompt: 'Quiero crear un Automatización',
                enable: true
            },
            {
                id: 'asset',
                icon: AssetIcon,
                label: 'Activo',
                description: 'Gestiona y organiza activos digitales y recursos',
                prompt: 'Quiero crear un Activo',
                enable: true
            },
            {
                id: 'app',
                icon: AppIcon,
                label: 'App',
                description: 'Desarrolla aplicaciones móviles y web personalizadas',
                prompt: 'Quiero crear un App',
                enable: true
            },
            {
                id: 'code',
                icon: CodeIcon,
                label: 'Código',
                description: 'Genera código limpio y funcional en múltiples lenguajes',
                prompt: 'Quiero crear un Código',
                enable: true
            },
            {
                id: 'avatar3d',
                icon: AvatarIcon,
                label: 'Avatar 3D',
                description: 'Crea avatares 3D personalizados y animados',
                prompt: 'Quiero crear un Avatar 3D',
                enable: true
            },
            {
                id: 'music',
                icon: MusicIcon,
                label: 'Música',
                description: 'Compose música original y melodías personalizadas',
                prompt: 'Quiero crear un Música',
                enable: true
            },
            {
                id: 'logo',
                icon: LogoIcon,
                label: 'Logo',
                description: 'Diseña logos únicos y profesionales para marcas',
                prompt: 'Quiero crear un Logo',
                enable: true
            },
            {
                id: 'map',
                icon: LogoIcon,
                label: 'Mapa',
                description: 'Crea mapas interactivos y visualizaciones geográficas',
                prompt: 'Quiero crear un Mapa',
                enable: true
            },
        ];

        // Si no hay selectedAgent o no tiene tools, devolver todos con enable: false
        if (!selectedAgent || !selectedAgent.tools || !Array.isArray(selectedAgent.tools)) {
            return baseCapacityItems.map(item => ({ ...item, enable: false }));
        }

        // Obtener los IDs de las herramientas del agente seleccionado
        const agentToolIds = selectedAgent.tools.map(tool => tool.id || tool);

        // Mapear los capacityItems y establecer enable basado en si están en selectedAgent.tools
        return baseCapacityItems.map(item => ({
            ...item,
            enable: agentToolIds.includes(item.id)
        }));
    };

    const capacityItems = getCapacityItems();

    const handleCapacityItem = (item) => {
        if(!item.enable) return;
        
        // Llamar a la función de callback si se proporciona
        if (onCapacityItemClick) {
            onCapacityItemClick(item);
        }
        
        // Llamar a la función original si se proporciona
        if (handleNavigationWithAgent) {
            handleNavigationWithAgent(item.prompt, {
                action: 'enableCapacity',
                capacityType: item.id
            });
        }
    };

    const filteredItems = getFilteredItems();

    return (
        <ul className={`${styles.menu} ${styles.capacities} ${!searchIncluded ? styles.searchIncluded : ''}`} >
            {searchIncluded && (
                <SearchIconWithIcon
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    ref={searchInputRef} >
                    <>
                        <div
                            style={{ marginLeft: "5px" }}
                            className={styles.searchIconsWrappers}
                        >
                            <img src={KIcon} alt="kIcon" />
                        </div>
                    </>
                </SearchIconWithIcon>
            )}
            {filteredItems.map((item) => {
                const IconComponent = item.icon;
                return (
                    <li 
                        key={item.id}
                        onClick={() => handleCapacityItem(item)}
                        style={{ cursor: !item.enable ? 'not-allowed' : 'pointer' }}
                        className={!item.enable ? styles.disabledItem : ''}
                    >
                        <div className={styles.icon}>
                            <IconComponent />
                        </div>
                        {item.label}
                    </li>
                );
            })}
        </ul>
    );
};

export default ChatMenuCapacities;