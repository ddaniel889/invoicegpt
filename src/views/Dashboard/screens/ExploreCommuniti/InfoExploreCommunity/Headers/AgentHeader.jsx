import React from "react";
import styles from "../InfoExploreCommunity.module.css";

const AgentHeader = ({ data, totalRatings, averageRating }) => {
  return (
    <div className={styles.agentHeader}>
      <div className={styles.agentHeaderImage}>
        {data?.image ? (
          <img src={data?.image} alt="AgentImage" />
        ) : (
          <div className={styles.imageAgentDefault}></div>
        )}
      </div>
      <div className={styles.agentHeaderContent}>
        <div className={styles.agentInfoHeader}>
          <h4>{averageRating || '0'}</h4>
          <span>Ratings ({totalRatings })</span>
        </div>
        <div className={styles.agentInfoHeader}>
          <h4>#16</h4>
          <span>Categoria</span>
        </div>
        <div className={styles.agentInfoHeader}>
          <h4>{data.totalChats}</h4>
          <span>Conversations</span>
        </div>
      </div>
    </div>
  );
};

export default AgentHeader;
