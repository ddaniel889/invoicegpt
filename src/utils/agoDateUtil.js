export const agoDateUtil = (dateString = 1746125310828) => {
    const date = new Date(dateString);
    const now = new Date();

    // Diferencia en segundos
    const diffInSeconds = Math.floor((now - date) / 1000);

    // Diferencia en minutos
    const diffInMinutes = Math.floor(diffInSeconds / 60);

    // Diferencia en horas
    const diffInHours = Math.floor(diffInMinutes / 60);

    // Diferencia en días
    const diffInDays = Math.floor(diffInHours / 24);

    // Diferencia en meses (aproximado)
    const diffInMonths = Math.floor(diffInDays / 30);

    if (diffInSeconds < 60) {
      return "Hace un momento";
    } else if (diffInMinutes < 60) {
      return `Hace ${diffInMinutes} minuto${diffInMinutes !== 1 ? "s" : ""}`;
    } else if (diffInHours < 24) {
      return `Hace ${diffInHours} hora${diffInHours !== 1 ? "s" : ""}`;
    } else if (diffInDays < 30) {
      return `Hace ${diffInDays} día${diffInDays !== 1 ? "s" : ""}`;
    } else if (diffInMonths < 12) {
      return `Hace ${diffInMonths} mes${diffInMonths !== 1 ? "es" : ""}`;
    } else {
      // Formato dd/mm/yyyy para fechas más antiguas
      const day = String(date.getDate()).padStart(2, "0");
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    }
  };