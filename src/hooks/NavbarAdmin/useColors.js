import { useState, useEffect } from "react";
import { updateAccount } from "../../actions/user";
import { useDispatch, useSelector } from "react-redux";
import { defaultColor, setTheme, setThemeColor } from "../../slices/themeSlices";

const fallbackColor = 'rgba(139, 139, 139, 1)';

export default function useColors() {
  const { user } = useSelector((state) => state.user);
  const { theme, themeColor } = useSelector((state) => state. theme);
  const dispatch = useDispatch();


  const [presetColors, setPresetColors] = useState( user?.themeSettings?.presetColors || [] );
  const [secondaryColor, setSecondaryColor] = useState(presetColors[presetColors.length - 1] || fallbackColor);


  useEffect(() => {
    // set data from DB
    const lastPresetColorOrFallback = presetColors[presetColors.length - 1] || fallbackColor;
    dispatch(setThemeColor(user?.themeSettings?.themeColor || defaultColor));
    dispatch(setTheme(user?.themeSettings?.theme || 'light'));
    setPresetColors(user?.themeSettings?.presetColors || []);
    setSecondaryColor( lastPresetColorOrFallback);
      
  }, []);
  
  useEffect(() => {
    // Sync colors data in DB
    syncDataInDb({ theme, themeColor, presetColors });
  }, [themeColor, theme, presetColors]);

  useEffect(() => {
    // reset secondaryColor when themeColor changes
    const lastPresetColorOrFallback = presetColors[presetColors.length - 1] || fallbackColor;
    const updatedSecondaryColor = themeColor === defaultColor
      ? lastPresetColorOrFallback
      : themeColor;
    setSecondaryColor(updatedSecondaryColor);

  }, [themeColor]);

  useEffect(() => {
    // keep clean the presetColors array
    // keep the secondaryColor, as last in presetColors
    setPresetColors((prevColors) => {
      let newPresetColors = [...prevColors];
      newPresetColors = [...new Set(newPresetColors)]; // remove duplicates
      newPresetColors = newPresetColors.filter(color => color !== secondaryColor); // remove secondaryColor if exists
      newPresetColors.push(secondaryColor);
      return newPresetColors;
    })
  }, [secondaryColor]);


  

  /**
   * This function syncs provided data on DB
   * @param {Object} data - The data to sync of type { theme, themeColor, presetColors }
   * @returns {Promise<void>}
   */
  async function syncDataInDb(data) {
    // Do not sync if all values are default
    const isDefault =
      data.theme === 'light' &&
      data.themeColor === defaultColor &&
      Array.isArray(data.presetColors) &&
      data.presetColors.length === 0;

    if (isDefault) {
      return;
    }

    await dispatch(
      updateAccount({
        data: {
          themeSettings: {
            ...user?.themeSettings,
            ...data,
          },
        },
      })
    );
  }

  return {
    presetColors,
    setPresetColors,
    secondaryColor,
  };
}
