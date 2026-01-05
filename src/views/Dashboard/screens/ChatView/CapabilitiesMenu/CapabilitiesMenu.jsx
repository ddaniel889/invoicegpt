import SearchIconWithIcon from "../../../components/SearchIconWithIcon/SearchIconWithIcon";
import { ReactComponent as DocumentIcon } from "./assets/documentIcon.svg";
import { ReactComponent as AutohelpIcon } from "./assets/autoHelpIcon.svg";
import { ReactComponent as VerificationListIcon } from "./assets/verificationListIcon.svg";
import { ReactComponent as EmailResponsesIcon } from "./assets/emailResponsesIcon.svg";
import { ReactComponent as MultimediaCategoryIcon } from "./assets/capabilitiesIcon.svg";
import { ReactComponent as AudioCategoryIcon } from "./assets/replicateAIIcon.svg";
import { ReactComponent as OrganizeAndClassifyIcon } from "./assets/organizeAndClassifyIcon.svg";
import { ReactComponent as OcrWritingIcon } from "./assets/ocrWritingIcon.svg";
import { ReactComponent as SqlQueryIcon } from "./assets/sqlQueryIcon.svg";
import { ReactComponent as GenerateGraphIcon } from "./assets/generateGraphIcon.svg";
import { ReactComponent as MapIcon } from "./assets/mapsIcon.svg";
import { ReactComponent as PredictionsIcon } from "./assets/predictionsIcon.svg";
import { ReactComponent as TemporalManagementIcon } from "./assets/temporalManagementIcon.svg";
import { ReactComponent as CalendarManagementIcon } from "./assets/calendarManagementIcon.svg";
import { ReactComponent as CodeGeneratorIcon } from "./assets/codeGeneratorIcon.svg";
import { ReactComponent as DocumentProcessorIcon } from "./assets/documentProcessorIcon.svg";
import { ReactComponent as GenerateAppIcon } from "./assets/generateAppIcon.svg";
import { ReactComponent as TaskManagerIcon } from "./assets/taskManagerIcon.svg";
import { ReactComponent as GanttChartIcon } from "./assets/ganttChartIcon.svg";
import { ReactComponent as PatternDetectionIcon } from "./assets/patternDetectionIcon.svg";
import { ReactComponent as IdentificationAndRecognitionIcon } from "./assets/identificationAndRecognitionIcon.svg";
import { ReactComponent as TrendAnalysisIcon } from "./assets/trendAnalysisIcon.svg";
import { ReactComponent as ReportIcon } from "./assets/reportIcon.svg";
import { ReactComponent as FormBuilderIcon } from "./assets/formBuilderIcon.svg";
import { ReactComponent as ContentAggregatorIcon } from "./assets/contentAggregatorIcon.svg";
import { ReactComponent as SocialAnalysisIcon } from "./assets/socialAnalysisIcon.svg";
import { ReactComponent as MockupsGeneratorIcon } from "./assets/mockupsGeneratorIcon.svg";
import { ReactComponent as LipsyncIcon } from "./assets/lipsyncIcon.svg";
import { ReactComponent as LogoDesignerIcon } from "./assets/logoDesignerIcon.svg";
import { ReactComponent as StoryboardIcon } from "./assets/storyboardIcon.svg";
import { ReactComponent as MindmapIcon } from "./assets/mindmapIcon.svg";
import { ReactComponent as TextToSpeechIcon } from "./assets/textToSpeechIcon.svg";
import { ReactComponent as MusicComposerIcon } from "./assets/musicComposerIcon.svg";
import { ReactComponent as SpeechToTextIcon } from "./assets/speechToTextIcon.svg";
import { ReactComponent as IconsIcon } from "./assets/iconsIcon.svg";
import { ReactComponent as PresentationsCreatorIcon } from "./assets/presentationsCreatorIcon.svg";
import { ReactComponent as ImagesGeneratorIcon } from "./assets/imagesGeneratorIcon.svg";
import { ReactComponent as PodcastsProducerIcon } from "./assets/podcastsProducerIcon.svg";
import { ReactComponent as Avatar3DIcon } from "./assets/avatar3DIcon.svg";
import { ReactComponent as VideoEditorIcon } from "./assets/videoEditorIcon.svg";
import { ReactComponent as Animation2D3DIcon } from "./assets/animation2D3DIcon.svg";
import { ReactComponent as SubtitlesIcon } from "./assets/subtitlesIcon.svg";
import { ReactComponent as MultiLanguageTranslatorIcon } from "./assets/multiLanguageTranslatorIcon.svg";
import { ReactComponent as generateFacturableDocumentIcon } from "./assets/generateFacturableDocumentIcon.svg";
import { ReactComponent as generateAssetIcon } from "./assets/generateAssetIcon.svg";
import { ReactComponent as generateContactIcon } from "./assets/generateContactIcon.svg";
import { ReactComponent as generateTableSuggestionsIcon } from "./assets/generateTableSuggestionsIcon.svg";
import { ReactComponent as generateAutomationIcon } from "./assets/generateAutomationIcon.svg";
import { ReactComponent as YourPromptsIcon } from "./assets/yourPromptsIcon.svg";
import { ReactComponent as SmartSummarizerIcon } from "./assets/smartSummarizerIcon.svg";
import { ReactComponent as ScenarioSimulationIcon } from "./assets/scenarioSimulationIcon.svg";
import { ReactComponent as ManualGuideIcon } from "./assets/manualGuideIcon.svg";
import { ReactComponent as AnomalyDetectionIcon } from "./assets/anomalyDetectionIcon.svg";
import { ReactComponent as ComparisonToolIcon } from "./assets/comparisonToolIcon.svg";
import { ReactComponent as SentimentAnalysisIcon } from "./assets/sentimentAnalysisIcon.svg";
import { ReactComponent as KpiGeneratorIcon } from "./assets/kpiGeneratorIcon.svg";
import { ReactComponent as InfographicGeneratorIcon } from "./assets/infographicGeneratorIcon.svg";
import { ReactComponent as defaultIcon } from "./assets/defaultsIcon.svg";
import { ReactComponent as promptsIcon } from "./assets/promptsIcon.svg";

import styles from "../ChatMenu.module.css";
import KIcon from "../../../assets/KIcon.svg";
import { useRef, useState, useEffect } from "react";


const ChatMenuCapacities = ({ setState, closeMenu, handleNavigationWithAgent, searchIncluded = true, searchValue = '', onCapacityItemClick, selectedAgent, allItemsActive = false }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const searchInputRef = useRef(null);
    console.log('selectedAgent',selectedAgent)
    
    // Efecto para hacer foco automático en el input de búsqueda cuando se carga el componente
    useEffect(() => {
        if (searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, []);

    // Definir baseCapacityItems fuera de las funciones para que esté disponible globalmente
    const baseCapacityItems = {
        prompts: {
            categoryInfo: {
                icon: promptsIcon,
                label: 'Prompts',
                description: 'Herramientas para mejorar instrucciones, análisis y generación de contenido inteligente'
            },
            items: {
                yourPrompts: {
                    id: 'yourPrompts',
                    icon: YourPromptsIcon,
                    label: 'Tus Prompts',
                    description: 'Guarda instrucciones para usarlas cuando necesites',
                    prompt: 'Actúa como un asistente especializado en gestión de prompts. Ayuda a crear, organizar y optimizar instrucciones para obtener mejores resultados con IA.',
                    enable: true
                },
                intelligentSummarizer: {
                    id: 'intelligentSummarizer',
                    icon: SmartSummarizerIcon,
                    label: 'Resumidor Inteligente',
                    description: 'Resume documentos y contenido extenso',
                    prompt: 'Actúa como un resumidor inteligente. Analiza el contenido proporcionado y crea un resumen conciso, estructurado y que capture los puntos clave manteniendo la información más importante.',
                    enable: true
                },
                scenarioSimulation: {
                    id: 'scenarioSimulation',
                    icon: ScenarioSimulationIcon,
                    label: 'Simulación de Escenarios',
                    description: 'Genera facturas y documentos de facturación automáticos',
                    prompt: 'Actúa como un simulador de escenarios empresariales. Analiza situaciones complejas y genera simulaciones detalladas con diferentes variables y resultados posibles.',
                    enable: true
                },
                manualGuide: {
                    id: 'manualGuide',
                    icon: ManualGuideIcon,
                    label: 'Manual/Guía',
                    description: 'Genera manuales y guías paso a paso',
                    prompt: 'Actúa como un creador de manuales y guías. Genera documentación clara, estructurada y fácil de seguir con instrucciones paso a paso para cualquier proceso o tarea.',
                    enable: true
                },
                anomalyDetection: {
                    id: 'anomalyDetection',
                    icon: AnomalyDetectionIcon,
                    label: 'Detección de Anomalías',
                    description: 'Identifica anomalías y patrones inusuales en datos',
                    prompt: 'Actúa como un detector de anomalías. Analiza datos y patrones para identificar comportamientos inusuales, outliers o eventos que se desvían de la normalidad.',
                    enable: true
                },
                comparisonTool: {
                    id: 'comparisonTool',
                    icon: ComparisonToolIcon,
                    label: 'Herramienta de Comparación',
                    description: 'Compara datos, documentos y contenido',
                    prompt: 'Actúa como una herramienta de comparación avanzada. Analiza y compara elementos, identificando similitudes, diferencias, ventajas y desventajas de manera estructurada.',
                    enable: true
                },
                sentimentAnalysis: {
                    id: 'sentimentAnalysis',
                    icon: SentimentAnalysisIcon,
                    label: 'Análisis de Sentimiento',
                    description: 'Analiza emociones y sentimientos en texto o audio',
                    prompt: 'Actúa como un analista de sentimientos. Evalúa el tono emocional, actitud y sentimientos expresados en texto, proporcionando análisis detallados de la percepción y emociones.',
                    enable: true
                },
                kpiGenerator: {
                    id: 'kpiGenerator',
                    icon: KpiGeneratorIcon,
                    label: 'Generador de KPIs',
                    description: 'Crea indicadores clave de rendimiento',
                    prompt: 'Actúa como un generador de KPIs. Crea indicadores clave de rendimiento relevantes, medibles y alineados con objetivos específicos del negocio o proyecto.',
                    enable: true
                },
                infographicGenerator: {
                    id: 'infographicGenerator',
                    icon: InfographicGeneratorIcon,
                    label: 'Infografía',
                    description: 'Crea infografías atractivas y profesionales',
                    prompt: 'Actúa como un diseñador de infografías. Crea representaciones visuales atractivas y profesionales que comuniquen información compleja de manera clara y efectiva.',
                    enable: true
                },
              
            }
        },
        capabilities: {
            categoryInfo: {
                icon: MultimediaCategoryIcon,
                label: 'Capacidades',
                description: 'Funcionalidades base para análisis, gestión de datos y productividad'
            },
            items: {
                organizeAndClassify: {
                    id: 'organizeAndClassify',
                    icon: OrganizeAndClassifyIcon,
                    label: 'Organizar y Clasificar',
                    description: 'Organiza y clasifica documentos automáticamente usando IA avanzada',
                    prompt: 'Actúa como un organizador inteligente. Clasifica, categoriza y estructura información de manera lógica y eficiente, creando sistemas de organización que faciliten el acceso y la gestión de datos.',
                    enable: true
                },
                ocrWriting: {
                    id: 'ocrWriting',
                    icon: OcrWritingIcon,
                    label: 'OCR para escritura',
                    description: 'Reconocimiento óptico de texto con precisión mejorada',
                    prompt: 'Actúa como un sistema OCR avanzado. Extrae y procesa texto de imágenes, documentos escaneados y contenido visual, convirtiendo información visual en texto editable y estructurado.',
                    enable: true
                },
                sqlQuery: {
                    id: 'sqlQuery',
                    icon: SqlQueryIcon,
                    label: 'Consulta SQL / NoSQL',
                    description: 'Ejecuta consultas SQL y NoSQL de forma inteligente',
                    prompt: 'Actúa como un experto en bases de datos. Genera, optimiza y ejecuta consultas SQL y NoSQL eficientes para extraer, analizar y manipular datos de manera precisa y rápida.',
                    enable: true
                },
                generateGraph: {
                    id: 'generateGraph',
                    icon: GenerateGraphIcon,
                    label: 'Generar Gráfica',
                    description: 'Genera gráficas y visualizaciones impactantes',
                    prompt: 'Actúa como un diseñador de visualizaciones de datos. Crea gráficos, diagramas y representaciones visuales que comuniquen información compleja de manera clara y atractiva.',
                    enable: true
                },
                map: {
                    id: 'map',
                    icon: MapIcon,
                    label: 'Mapa',
                    description: 'Integración avanzada con mapas y ubicaciones',
                    prompt: 'Actúa como un especialista en geolocalización. Procesa información geográfica, crea mapas interactivos y proporciona análisis basados en ubicación y datos espaciales.',
                    enable: true
                },
                predictions: {
                    id: 'predictions',
                    icon: PredictionsIcon,
                    label: 'Predicciones',
                    description: 'Modelos de machine learning para predicciones',
                    prompt: 'Actúa como un analista predictivo. Utiliza datos históricos y patrones para generar predicciones precisas, tendencias futuras y proyecciones basadas en machine learning.',
                    enable: true
                },
                temporalManagement: {
                    id: 'temporalManagement',
                    icon: TemporalManagementIcon,
                    label: 'Gestión Temporal',
                    description: 'Tiempo, Horarios, Cronómetro y Temporizador',
                    prompt: 'Actúa como un gestor de tiempo inteligente. Organiza horarios, gestiona cronómetros, crea temporizadores y optimiza la planificación temporal para máxima productividad.',
                    enable: true
                },
                calendarManagement: {
                    id: 'calendarManagement',
                    icon: CalendarManagementIcon,
                    label: 'Calendario/ Recordatorios',
                    description: 'Gestión avanzada de eventos y recordatorios',
                    prompt: 'Actúa como un asistente de calendario inteligente. Gestiona eventos, programación, recordatorios y coordinación de horarios de manera eficiente y organizada.',
                    enable: true
                },
                codeGenerator: {
                    id: 'codeGenerator',
                    icon: CodeGeneratorIcon,
                    label: 'Generador de Código',
                    description: 'Genera y analiza código con IA',
                    prompt: 'Actúa como un desarrollador experto. Genera código limpio, eficiente y bien documentado en múltiples lenguajes de programación, siguiendo las mejores prácticas de desarrollo.',
                    enable: true
                },
                document: {
                    id: 'document',
                    icon: DocumentIcon,
                    label: 'Documentos',
                    description: 'Genera documentos por secciones',
                    prompt: 'Actúa como un generador de documentos profesional. Crea documentos estructurados, bien formateados y organizados por secciones según las necesidades específicas del usuario.',
                    enable: true
                },
                documentProcessor: {
                    id: 'documentProcessor',
                    icon: DocumentProcessorIcon,
                    label: 'Procesador de Documentos',
                    description: 'Análisis y procesamiento inteligente de documentos',
                    prompt: 'Actúa como un procesador de documentos inteligente. Analiza, extrae información, convierte formatos y procesa documentos de manera automática y eficiente.',
                    enable: true
                },
                generateApp: {
                    id: 'generateApp',
                    icon: GenerateAppIcon,
                    label: 'Generar App',
                    description: 'Genera Interfaces web y guarda informacion en tus tablas',
                    prompt: 'Actúa como un desarrollador de aplicaciones. Genera interfaces web funcionales, conecta con bases de datos y crea aplicaciones completas con funcionalidades específicas.',
                    enable: true
                },
                autohelp: {
                    id: 'autohelp',
                    icon: AutohelpIcon,
                    label: 'Autoayuda',
                    description: 'Sistema de autoayuda y soporte inteligente',
                    prompt: 'Actúa como un sistema de autoayuda inteligente. Proporciona soporte técnico, resuelve dudas comunes y guía a los usuarios a través de procesos paso a paso de manera autónoma.',
                    enable: true
                },
                verificationList: {
                    id: 'verificationList',
                    icon: VerificationListIcon,
                    label: 'Lista de Verificación (Checklist)',
                    description: 'Gestión inteligente de tareas y verificaciones',
                    prompt: 'Actúa como un gestor de listas de verificación. Crea, organiza y gestiona checklists inteligentes que aseguren el cumplimiento de procesos y la calidad en la ejecución de tareas.',
                    enable: true
                },
                emailResponses: {
                    id: 'emailResponses',
                    icon: EmailResponsesIcon,
                    label: 'Email (Respuestas)',
                    description: 'Genera y guarda respuestas inteligentes para emails',
                    prompt: 'Actúa como un asistente de email inteligente. Genera respuestas profesionales, personalizadas y contextualmente apropiadas para diferentes tipos de comunicaciones por correo electrónico.',
                    enable: true
                },
                taskManager: {
                    id: 'taskManager',
                    icon: TaskManagerIcon,
                    label: 'Gestor de Tareas',
                    description: 'Organización inteligente de proyectos y tareas',
                    prompt: 'Actúa como un gestor de proyectos inteligente. Organiza, prioriza y coordina tareas, establece dependencias y optimiza flujos de trabajo para máxima eficiencia.',
                    enable: true
                },
                ganttChart: {
                    id: 'ganttChart',
                    icon: GanttChartIcon,
                    label: 'Cronograma (Gantt)',
                    description: 'Crea cronogramas y diagramas de Gantt',
                    prompt: 'Actúa como un planificador de proyectos. Crea cronogramas detallados, diagramas de Gantt y calendarios de proyecto que optimicen la gestión del tiempo y recursos.',
                    enable: true
                },
                patternDetection: {
                    id: 'patternDetection',
                    icon: PatternDetectionIcon,
                    label: 'Detección de Patrones',
                    description: 'Identifica patrones complejos en datos',
                    prompt: 'Actúa como un detector de patrones avanzado. Identifica patrones complejos, correlaciones y tendencias en conjuntos de datos para extraer insights valiosos.',
                    enable: true
                },
                identificationAndRecognition: {
                    id: 'identificationAndRecognition',
                    icon: IdentificationAndRecognitionIcon,
                    label: 'Identificación y Reconocimiento',
                    description: 'Identifica objetos, personas y contenido',
                    prompt: 'Actúa como un sistema de reconocimiento inteligente. Identifica y clasifica objetos, personas, texto y contenido visual con alta precisión usando técnicas de IA avanzadas.',
                    enable: true
                },
                trendAnalysis: {
                    id: 'trendAnalysis',
                    icon: TrendAnalysisIcon,
                    label: 'Análisis de Tendéncias',
                    description: 'Estudia tendencias de mercado y comportamiento',
                    prompt: 'Actúa como un analista de tendencias. Examina datos históricos y actuales para identificar patrones de mercado, comportamientos y tendencias emergentes.',
                    enable: true
                },
                report: {
                    id: 'report',
                    icon: ReportIcon,
                    label: 'Informe/Reporte',
                    description: 'Crea informes profesionales automáticamente',
                    prompt: 'Actúa como un generador de informes profesionales. Crea reportes detallados, bien estructurados y visualmente atractivos que comuniquen información compleja de manera clara.',
                    enable: true
                },
                formBuilder: {
                    id: 'formBuilder',
                    icon: FormBuilderIcon,
                    label: 'Constructor de Formularios',
                    description: 'Diseña formularios inteligentes y adaptativos',
                    prompt: 'Actúa como un diseñador de formularios inteligente. Crea formularios dinámicos, adaptativos y funcionales que optimicen la recolección y validación de datos.',
                    enable: true
                },
                contentAggregator: {
                    id: 'contentAggregator',
                    icon: ContentAggregatorIcon,
                    label: 'Agregador de Contenido',
                    description: 'Gestiona feeds RSS y contenido programado',
                    prompt: 'Actúa como un agregador de contenido inteligente. Recopila, organiza y presenta información de múltiples fuentes de manera estructurada y actualizada.',
                    enable: true
                },
                socialAnalysis: {
                    id: 'socialAnalysis',
                    icon: SocialAnalysisIcon,
                    label: 'Análisis Social',
                    description: 'Monitorea y analiza redes sociales mediante URL',
                    prompt: 'Actúa como un analista de redes sociales. Monitorea, analiza y extrae insights de contenido social, métricas de engagement y tendencias de conversación.',
                    enable: true
                },
              
            }
        },
        replicateAI: {
            categoryInfo: {
                icon: AudioCategoryIcon,
                label: 'Replicate-AI',
                description: 'Capacidades creativas y multimedia avanzadas potenciadas con IA generativa'
            },
            items: {
                mockupsGenerator: {
                    id: 'mockupsGenerator',
                    icon: MockupsGeneratorIcon,
                    label: 'Generador de Mockups',
                    description: 'Crea mockups profesionales y incrustando imágenes',
                    prompt: 'Actúa como un diseñador de mockups profesional. Crea representaciones visuales realistas de productos, interfaces y diseños que muestren cómo se verán en el mundo real.',
                    enable: true
                },
                lipsync: {
                    id: 'lipsync',
                    icon: LipsyncIcon,
                    label: 'Sincronización Labial',
                    description: 'Sincroniza audio con movimiento labial en videos',
                    prompt: 'Actúa como un especialista en sincronización labial. Alinea perfectamente el movimiento de los labios con el audio para crear videos realistas y profesionales.',
                    enable: true
                },
                logoDesigner: {
                    id: 'logoDesigner',
                    icon: LogoDesignerIcon,
                    label: 'Diseñador de Logos',
                    description: 'Diseña logos profesionales con IA',
                    prompt: 'Actúa como un diseñador de logos experto. Crea identidades visuales únicas, memorables y profesionales que representen perfectamente la marca y sus valores.',
                    enable: true
                },
                storyboard: {
                    id: 'storyboard',
                    icon: StoryboardIcon,
                    label: 'Storyboard',
                    description: 'Crea guiones para videos, podcasts y presentaciones para contar histórias, videos y animaciones',
                    prompt: 'Actúa como un creador de storyboards. Desarrolla guiones visuales detallados que planifiquen la narrativa, composición y flujo de videos, presentaciones y contenido multimedia.',
                    enable: true
                },
                mindmap: {
                    id: 'mindmap',
                    icon: MindmapIcon,
                    label: 'Mapas Mentales',
                    description: 'Crea mapas mentales interactivos y diagramas',
                    prompt: 'Actúa como un creador de mapas mentales. Organiza información compleja en estructuras visuales intuitivas que faciliten la comprensión y el aprendizaje.',
                    enable: true
                },
                textToSpeech: {
                    id: 'textToSpeech',
                    icon: TextToSpeechIcon,
                    label: 'Texto a Voz',
                    description: 'Convierte texto en audio con voces naturales',
                    prompt: 'Actúa como un convertidor de texto a voz avanzado. Transforma texto en audio con voces naturales, expresivas y de alta calidad para diferentes propósitos.',
                    enable: true
                },
                musicComposer: {
                    id: 'musicComposer',
                    icon: MusicComposerIcon,
                    label: 'Compositor Musical',
                    description: 'Genera música y efectos sonoros con IA',
                    prompt: 'Actúa como un compositor musical inteligente. Crea música original, melodías y efectos sonoros que se adapten perfectamente al contexto y la emoción deseada.',
                    enable: true
                },
                speechToText: {
                    id: 'speechToText',
                    icon: SpeechToTextIcon,
                    label: 'Voz a Texto',
                    description: 'Transcribe audio y video a texto',
                    prompt: 'Actúa como un transcritor de audio avanzado. Convierte audio y video a texto escrito con alta precisión, manteniendo la estructura y el contexto del contenido.',
                    enable: true
                },
                icons: {
                    id: 'icons',
                    icon: IconsIcon,
                    label: 'Iconos',
                    description: 'Diseña iconos vectoriales personalizados',
                    prompt: 'Actúa como un diseñador de iconos especializado. Crea iconos vectoriales únicos, escalables y coherentes que comuniquen conceptos de manera clara y universal.',
                    enable: true
                },
                presentationsCreator: {
                    id: 'presentationsCreator',
                    icon: PresentationsCreatorIcon,
                    label: 'Creador de Presentaciones',
                    description: 'Genera presentaciones profesionales',
                    prompt: 'Actúa como un creador de presentaciones profesional. Diseña presentaciones atractivas, bien estructuradas y visualmente impactantes que comuniquen ideas de manera efectiva.',
                    enable: true
                },
                imagesGenerator: {
                    id: 'imagesGenerator',
                    icon: ImagesGeneratorIcon,
                    label: 'Generador de Imágenes',
                    description: 'Crea imágenes y arte digital con IA',
                    prompt: 'Actúa como un generador de imágenes creativo. Produce arte digital, ilustraciones y fotografías de alta calidad que cumplan con especificaciones creativas específicas.',
                    enable: true
                },
                podcastsProducer: {
                    id: 'podcastsProducer',
                    icon: PodcastsProducerIcon,
                    label: 'Productor de Podcasts',
                    description: 'Produce y edita podcasts profesionales',
                    prompt: 'Actúa como un productor de podcasts profesional. Crea, edita y produce contenido de audio de alta calidad con mezcla, efectos y post-producción profesional.',
                    enable: true
                },
                avatar3D: {
                    id: 'avatar3D',
                    icon: Avatar3DIcon,
                    label: 'Avatar 3D',
                    description: 'Crea avatares tridimensionales realistas',
                    prompt: 'Actúa como un diseñador de avatares 3D. Crea representaciones tridimensionales realistas y personalizadas que capturen características únicas y expresiones naturales.',
                    enable: true
                },
                videoEditor: {
                    id: 'videoEditor',
                    icon: VideoEditorIcon,
                    label: 'Editor de Video',
                    description: 'Edita y produce videos con IA',
                    prompt: 'Actúa como un editor de video profesional. Edita, monta y produce videos de alta calidad con transiciones, efectos y optimización automática del contenido.',
                    enable: true
                },
                animation2D3D: {
                    id: 'animation2D3D',
                    icon: Animation2D3DIcon,
                    label: 'Animación 2D/3D',
                    description: 'Crea animaciones 2D y 3D profesionales',
                    prompt: 'Actúa como un animador profesional. Crea animaciones fluidas y expresivas tanto en 2D como en 3D, con atención al detalle y la narrativa visual.',
                    enable: true
                },
                subtitles: {
                    id: 'subtitles',
                    icon: SubtitlesIcon,
                    label: 'Subtítulos',
                    description: 'Genera subtítulos automáticos para videos',
                    prompt: 'Actúa como un generador de subtítulos inteligente. Crea subtítulos precisos, sincronizados y bien formateados que mejoren la accesibilidad y comprensión del contenido.',
                    enable: true
                },
                multiLanguageTranslator: {
                    id: 'multiLanguageTranslator',
                    icon: MultiLanguageTranslatorIcon,
                    label: 'Traductor Multiidioma',
                    description: 'Traduce contenido a múltiples idiomas',
                    prompt: 'Actúa como un traductor multilingüe experto. Traduce contenido manteniendo el contexto, tono y significado original en múltiples idiomas con precisión cultural.',
                    enable: true
                }
            }
        },
        predeterminados: {
            categoryInfo: {
                icon: defaultIcon,
                label: 'Predeterminados',
                description: 'Acciones nativas del agente enfocadas en productividad inmediata'
            },
            items: {
                generateFacturableDocument: {
                    id: 'generateFacturableDocument',
                    icon: generateFacturableDocumentIcon,
                    label: 'Generar documento facturable',
                    description: 'Genera facturas y documentos de facturación automáticos',
                    prompt: 'Actúa como un generador de documentos facturables. Crea facturas, recibos y documentos de facturación profesionales con cálculos automáticos y cumplimiento legal.',
                    enable: true
                },
                generateAsset: {
                    id: 'generateAsset',
                    icon: generateAssetIcon,
                    label: 'Generador de Activos',
                    description: 'Crea activos digitales optimizados automáticamente',
                    prompt: 'Actúa como un generador de activos digitales. Crea y optimiza recursos digitales como imágenes, videos y documentos para diferentes plataformas y usos.',
                    enable: true
                },  
                generateContact: {
                    id: 'generateContact',
                    icon: generateContactIcon,
                    label: 'Generador de Contactos',
                    description: 'Crea y gestiona bases de datos de contactos',
                    prompt: 'Actúa como un gestor de contactos inteligente. Crea, organiza y mantiene bases de datos de contactos con información estructurada y actualizada.',
                    enable: true
                },  
                generateTableSuggestions: {
                    id: 'generateTableSuggestions',
                    icon: generateTableSuggestionsIcon,
                    label: 'Sugerencias de Tablas',
                    description: 'Optimiza estructuras de tablas y bases de datos',
                    prompt: 'Actúa como un consultor de bases de datos. Analiza y optimiza estructuras de tablas, relaciones y esquemas para mejorar el rendimiento y la organización de datos.',
                    enable: true
                },  
                generateAutomation: {
                    id: 'generateAutomation',
                    icon: generateAutomationIcon,
                    label: 'Generar Automatización',
                    description: 'Configura y conecta procesos y flujos de trabajo',
                    prompt: 'Actúa como un especialista en automatización. Diseña, configura y conecta flujos de trabajo automatizados que optimicen procesos y reduzcan tareas manuales.',
                    enable: true
                },  
            }
        },
       
    };

    // Función para obtener las categorías con sus items filtrados
    const getFilteredCategories = () => {
        const searchQuery = searchIncluded ? searchTerm : searchValue;
        const categories = getCategories();
        
        if (!searchQuery.trim()) {
            // Sin búsqueda, devolver todas las categorías con todos sus items
            return categories.map(category => ({
                ...category,
                items: Object.values(baseCapacityItems[category.key].items).map(item => ({
                    ...item,
                    enable: allItemsActive ? true : (capacityItems.find(ci => ci.id === item.id)?.enable || false)
                }))
            }));
        }

        // Con búsqueda, filtrar items y devolver solo categorías que tengan items que coincidan
        return categories.map(category => {
            const categoryItems = Object.values(baseCapacityItems[category.key].items);
            
            // Verificar si la categoría coincide con la búsqueda
            const categoryMatches = category.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  category.description.toLowerCase().includes(searchQuery.toLowerCase());
            
            const filteredItems = categoryItems.filter(item => {
                if (searchIncluded) {
                    // Modo con SearchIconWithIcon: busca solo en label
                    return item.label.toLowerCase().includes(searchQuery.toLowerCase());
                } else {
                    // Modo sin SearchIconWithIcon: busca en label y description
                    return item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchQuery.toLowerCase());
                }
            }).map(item => ({
                ...item,
                enable: allItemsActive ? true : (capacityItems.find(ci => ci.id === item.id)?.enable || false)
            }));

            // Si la categoría coincide, mostrar todos sus items
            // Si no, mostrar solo los items que coincidan
            const itemsToShow = categoryMatches ? 
                categoryItems.map(item => ({
                    ...item,
                    enable: allItemsActive ? true : (capacityItems.find(ci => ci.id === item.id)?.enable || false)
                })) : 
                filteredItems;

            return {
                ...category,
                items: itemsToShow
            };
        }).filter(category => category.items.length > 0); // Solo devolver categorías que tengan items
    };
    
    // Función para obtener los capacityItems con enable basado en selectedAgent.tools
    const getCapacityItems = () => {

        // Convertir el objeto de objetos a un array plano
        const flattenCapacityItems = () => {
            const flattened = [];
            Object.values(baseCapacityItems).forEach(category => {
                Object.values(category.items).forEach(item => {
                    flattened.push(item);
                });
            });
            return flattened;
        };

        const allCapacityItems = flattenCapacityItems();

        // Si allItemsActive es true, devolver todos los elementos activos
        if (allItemsActive) {
            return allCapacityItems.map(item => ({ ...item, enable: true }));
        }

        // Si no hay selectedAgent o no tiene tools, devolver todos con enable: false
        if (!selectedAgent || !selectedAgent.tools || !Array.isArray(selectedAgent.tools)) {
            return allCapacityItems.map(item => ({ ...item, enable: false }));
        }

        // Obtener los IDs de las herramientas del agente seleccionado
        const agentToolIds = selectedAgent.tools.map(tool => tool.id || tool);

        // Mapear los capacityItems y establecer enable basado en si están en selectedAgent.tools
        return allCapacityItems.map(item => ({
            ...item,
            enable: agentToolIds.includes(item.id)
        }));
    };

    // Función para obtener las categorías con su información
    const getCategories = () => {
        return Object.entries(baseCapacityItems).map(([key, category]) => ({
            key,
            ...category.categoryInfo
        }));
    };

    // Ejemplo de uso de la nueva estructura:
    // - Acceder a una categoría: baseCapacityItems.documentos.categoryInfo
    // - Acceder a un item específico: baseCapacityItems.documentos.items.document
    // - Obtener todas las categorías: getCategories()
    // - Obtener todos los items: getCapacityItems()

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

    const filteredCategories = getFilteredCategories();

    return (
        <div className={`${styles.menu} ${styles.capacities} ${!searchIncluded ? styles.searchIncluded : ''}`}>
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
            
            {filteredCategories.map((category) => {
                const CategoryIconComponent = category.icon;
                return (
                    <div key={category.key} className={styles.categoryGroup}>
                        {/* Header de la categoría */}
                        <div className={styles.categoryHeader}>
                            <div className={styles.categoryIcon}>
                                <CategoryIconComponent />
                            </div>
                            <div className={styles.categoryInfo}>
                                <h3 className={styles.categoryTitle}>{category.label}</h3>
                                <p className={styles.categoryDescription}>{category.description}</p>
                            </div>
                        </div>
                        
                        {/* Items de la categoría */}
                        <ul className={styles.capabilitiesList}>
                            {category.items.map((item) => {
                                const IconComponent = item.icon;
                                return (
                                    <li 
                                        key={item.id}
                                        onClick={() => handleCapacityItem(item)}
                                        style={{ cursor: !item.enable ? 'not-allowed' : 'pointer' }}
                                        className={`${styles.categoryItem} ${!item.enable ? styles.disabledItem : ''}`}
                                    >
                                        <div className={styles.icon}>
                                            <IconComponent />
                                        </div>
                                        <div className={styles.itemInfo}>
                                            <span className={styles.itemLabel}>{item.label}</span>
                                            <span className={styles.itemDescription}>{item.description}</span>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                );
            })}
        </div>
    );
};

export default ChatMenuCapacities;