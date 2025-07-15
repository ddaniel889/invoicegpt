# Editor WYSIWYG

Un editor de texto enriquecido (WYSIWYG - What You See Is What You Get) completamente funcional y reutilizable para React.

## Características

- ✅ **Formato de texto**: Negrita, cursiva, subrayado, tachado
- ✅ **Alineación**: Izquierda, centro, derecha
- ✅ **Listas**: Numeradas y con viñetas
- ✅ **Bloques**: Citas y código
- ✅ **Fuentes**: Selección de familia y tamaño de fuente
- ✅ **Colores**: Selector de color de texto
- ✅ **Enlaces**: Inserción de URLs
- ✅ **Imágenes**: Inserción de imágenes desde URL
- ✅ **Tablas**: Creación de tablas personalizables
- ✅ **Emojis**: Inserción de emojis
- ✅ **Responsive**: Diseño adaptable a móviles
- ✅ **Temas**: Soporte para temas personalizados
- ✅ **Modo solo lectura**: Para visualización
- ✅ **Placeholder**: Texto de ejemplo
- ✅ **Auto-focus**: Enfoque automático
- ✅ **Callbacks**: Eventos personalizables

## Instalación

El editor ya está incluido en el proyecto. Para usarlo, simplemente importa el componente:

```jsx
import WysiwygEditor from '../components/WysiwygEditor/WysiwygEditor';
```

## Uso Básico

```jsx
import React, { useState } from 'react';
import WysiwygEditor from '../components/WysiwygEditor/WysiwygEditor';

function MyComponent() {
  const [content, setContent] = useState('');

  return (
    <WysiwygEditor
      content={content}
      onChange={setContent}
      placeholder="Escribe tu contenido aquí..."
    />
  );
}
```

## Props

| Prop | Tipo | Por defecto | Descripción |
|------|------|-------------|-------------|
| `content` | `string` | `''` | Contenido HTML del editor |
| `onChange` | `function` | - | Callback cuando cambia el contenido |
| `placeholder` | `string` | `'Escribe aquí...'` | Texto de placeholder |
| `readOnly` | `boolean` | `false` | Modo solo lectura |
| `showToolbar` | `boolean` | `true` | Mostrar barra de herramientas |
| `className` | `string` | `''` | Clases CSS adicionales |
| `style` | `object` | `{}` | Estilos inline adicionales |
| `onFocus` | `function` | - | Callback cuando el editor recibe foco |
| `onBlur` | `function` | - | Callback cuando el editor pierde foco |
| `autoFocus` | `boolean` | `false` | Enfoque automático al montar |
| `minHeight` | `string` | `'200px'` | Altura mínima del editor |
| `maxHeight` | `string` | `'none'` | Altura máxima del editor |

## Ejemplos de Uso

### Editor Básico

```jsx
<WysiwygEditor
  content={content}
  onChange={setContent}
/>
```

### Editor Solo Lectura

```jsx
<WysiwygEditor
  content={content}
  readOnly={true}
  showToolbar={false}
/>
```

### Editor con Altura Personalizada

```jsx
<WysiwygEditor
  content={content}
  onChange={setContent}
  minHeight="300px"
  maxHeight="600px"
/>
```

### Editor con Callbacks

```jsx
<WysiwygEditor
  content={content}
  onChange={setContent}
  onFocus={() => console.log('Editor enfocado')}
  onBlur={() => console.log('Editor perdió foco')}
  placeholder="Comienza a escribir..."
/>
```

### Editor con Estilos Personalizados

```jsx
<WysiwygEditor
  content={content}
  onChange={setContent}
  className="my-custom-editor"
  style={{ border: '2px solid #007bff' }}
/>
```

## Funciones de Utilidad

El editor incluye un conjunto de funciones de utilidad que puedes usar directamente:

```jsx
import { 
  getEditorContent, 
  setEditorContent, 
  clearEditor,
  insertLink,
  insertImage,
  insertTable,
  insertEmoji
} from '../../utils/editorUtils';

// Obtener contenido
const content = getEditorContent(editorRef);

// Establecer contenido
setEditorContent('<p>Nuevo contenido</p>', editorRef);

// Limpiar editor
clearEditor(editorRef);

// Insertar elementos
insertLink('https://ejemplo.com', 'Texto del enlace', editorRef);
insertImage('https://ejemplo.com/imagen.jpg', 'Descripción', editorRef);
insertTable(3, 4, editorRef); // 3 filas, 4 columnas
insertEmoji('😊', editorRef);
```

## Barra de Herramientas

La barra de herramientas incluye las siguientes funcionalidades:

### Formato de Texto
- **B** - Negrita
- **I** - Cursiva  
- **U** - Subrayado
- **S** - Tachado

### Alineación
- **⬅️** - Alinear izquierda
- **↔️** - Centrar
- **➡️** - Alinear derecha

### Listas y Bloques
- **1️⃣** - Lista numerada
- **•️⃣** - Lista con viñetas
- **💬** - Cita
- **&lt;/&gt;** - Código

### Fuentes
- Selector de familia de fuente
- Selector de tamaño de fuente

### Color y Media
- **🎨** - Color de texto
- **🔗** - Insertar enlace
- **🖼️** - Insertar imagen
- **📊** - Insertar tabla
- **😊** - Insertar emoji
- **🧹** - Limpiar formato

## Temas

El editor soporta temas personalizados:

```css
/* Tema oscuro */
.editorContainer.theme-dark {
  background: #2d3748;
  border-color: #4a5568;
}
```

## Responsive Design

El editor es completamente responsive y se adapta a diferentes tamaños de pantalla:

- **Desktop**: Barra de herramientas horizontal completa
- **Tablet**: Barra de herramientas reorganizada
- **Mobile**: Barra de herramientas vertical compacta

## Eventos

El editor emite los siguientes eventos:

- `onChange`: Cuando cambia el contenido
- `onFocus`: Cuando recibe foco
- `onBlur`: Cuando pierde foco

## Accesibilidad

El editor incluye:

- Soporte para navegación por teclado
- Atributos ARIA apropiados
- Textos alternativos para imágenes
- Contraste de colores adecuado

## Compatibilidad

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ React 16.8+

## Personalización

### Estilos CSS

Puedes personalizar la apariencia del editor modificando los archivos CSS:

- `WysiwygEditor.module.css` - Estilos del editor
- `EditorToolbar.module.css` - Estilos de la barra de herramientas

### Configuración

Puedes modificar la configuración por defecto en `editorUtils.js`:

```jsx
export const defaultEditorConfig = {
  fontFamilies: ['Arial', 'Times New Roman', 'Courier New'],
  fontSizes: ['12px', '14px', '16px', '18px', '20px'],
  colors: ['#000000', '#FF0000', '#00FF00', '#0000FF'],
  emojis: ['😊', '😂', '❤️', '👍', '🎉']
};
```

## Troubleshooting

### Problemas Comunes

1. **El editor no se actualiza**: Asegúrate de que el prop `content` esté cambiando
2. **La barra de herramientas no funciona**: Verifica que `showToolbar` sea `true`
3. **Los estilos no se aplican**: Revisa que los archivos CSS estén importados correctamente

### Debug

Para debuggear el editor, puedes usar:

```jsx
<WysiwygEditor
  content={content}
  onChange={(newContent) => {
    console.log('Contenido actualizado:', newContent);
    setContent(newContent);
  }}
  onFocus={() => console.log('Editor enfocado')}
  onBlur={() => console.log('Editor perdió foco')}
/>
```

## Contribución

Para contribuir al editor:

1. Modifica los archivos en `src/components/WysiwygEditor/`
2. Actualiza la documentación en `README.md`
3. Prueba en diferentes navegadores y dispositivos
4. Asegúrate de que el código sea accesible

## Licencia

Este editor es parte del proyecto FacturaGPT y está sujeto a la misma licencia. 