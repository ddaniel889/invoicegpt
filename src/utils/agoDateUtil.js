import React from "react";

const AgoDateComponent = ({ dateString }) => {
  // A simple component that displays the formatted date
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return <span>{`${day}/${month}/${year}`}</span>;
};

export const formatAgoDate= ({dateString=1746125310828,t}) => {

  const date = new Date(dateString);
  const now = new Date();

  const diffInSeconds = Math.floor((now - date) / 1000);
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);
  const diffInMonths = Math.floor(diffInDays / 30);

  let result = "";
  if (diffInSeconds < 60) {
    result = t("time.just_now", "Hace un momento");
  } else if (diffInMinutes < 60) {
    result = t("time.minutes_ago", {
      count: diffInMinutes,
      defaultValue: `Hace ${diffInMinutes} minuto${diffInMinutes !== 1 ? "s" : ""}`
    });
  } else if (diffInHours < 24) {
    result = t("time.hours_ago", {
      count: diffInHours,
      defaultValue: `Hace ${diffInHours} hora${diffInHours !== 1 ? "s" : ""}`
    });
  } else if (diffInDays < 30) {
    result = t("time.days_ago", {
      count: diffInDays,
      defaultValue: `Hace ${diffInDays} día${diffInDays !== 1 ? "s" : ""}`
    });
  } else if (diffInMonths < 12) {
    result = t("time.months_ago", {
      count: diffInMonths,
      defaultValue: `Hace ${diffInMonths} mes${diffInMonths !== 1 ? "es" : ""}`
    });
  } else {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    result = `${day}/${month}/${year}`;
  }

  return result;
};

export const agoDate = ({ dateString = 1746125310828 }) => {
  return <AgoDateComponent dateString={dateString} />;
};

// export default AgoDate;

// module.exports = {
//   agoDate
// }
