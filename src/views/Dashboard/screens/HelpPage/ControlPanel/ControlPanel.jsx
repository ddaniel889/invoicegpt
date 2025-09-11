import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import styles from "../HelpCenter.module.css";
import { ReactComponent as ControlPanelGreenIcon } from "../../../assets/ControlPanelGreenIcon.svg";
import { ReactComponent as GreenExclamationIcon } from "../../../assets/GreenExclamationIcon.svg";
import RedirectionCategoryHelp from "../RedirectionCategoryHelp";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";

const ControlPanel = ({ setSelectedCategory, articles, removeIds = false, registerSectionRef }) => {
  const { t } = useTranslation("helpPage");

  return (
    <div>
      <TemplateArticleHelp
        title={t('community')}
        Icon={ControlPanelGreenIcon}
        setSelectedCategory={setSelectedCategory}
        validate={false}
      />

      <div className={styles.SteepCategory}>
        <section
          {...(!removeIds && { id: "what_is_community" })}
          ref={(el) => registerSectionRef && registerSectionRef("what_is_community")(el)}
        >
          <h2>{t('community')}</h2>
          <p>{t('community_description')}</p>
          <p>{t('ideal_place_to_learn_discover_expand')}</p>
          <h3>{t('what_is_community')}</h3>
          <ul>
            <span>{t('community_functions_as_internal_marketplace')}</span>
            <li>{t('explore_agents_created_by_others_or_publish_yours')}</li>
            <li>{t('discover_public_or_paid_automations_ready_to_use')}</li>
            <li>{t('access_shared_lists_variables_templates')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "explore_all_resources" })}
          ref={(el) => registerSectionRef && registerSectionRef("explore_all_resources")(el)}
        >
          <h3>{t('explore_all_resources')}</h3>
          <ul>
            <li>{t('search_by_category_or_sector')}</li>
            <li>{t('filter_by_popularity_downloads_ratings')}</li>
            <li>{t('review_usage_metrics_and_comments_before_installing')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('example_enter_workspace_with_ready_automations')}</p>
            </div>
          </div>
        </section>

        <section
          {...(!removeIds && { id: "usage_metrics_and_ratings" })}
          ref={(el) => registerSectionRef && registerSectionRef("usage_metrics_and_ratings")(el)}
        >
          <h3>{t('usage_metrics_and_ratings')}</h3>
          <ul>
            <span>{t('each_published_resource_shows_key_info')}</span>
            <li>{t('number_of_uses_or_accesses')}→ {t('how_many_users_installed_or_ran_it')}</li>
            <li>{t('average_rating_stars')}→ {t('aggregated_score_based_on_feedback')}</li>
          </ul>

          <h4 className={styles.textGray}>{t('where_to_rate_resources')}</h4>
          <ul>
            <span>{t('rate_directly_from_community')}</span>
            <li>{t('automations')}→{t('from_settings_workspace_rate_option')}</li>
            <li>{t('agents')}→ {t('from_interactive_chat_after_session')}</li>
            <li>{t('table_templates')}→ {t('via_options_button_three_dots_rate')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "publish_any_resource_step_by_step" })}
          ref={(el) => registerSectionRef && registerSectionRef("publish_any_resource_step_by_step")(el)}
        >
          <h3>{t('publish_any_resource_step_by_step')}</h3>
          <ol className={styles.olstyle}>
            <li className={styles.semibold}>{t('access_community_from_your_workspace')}</li>
            <li className={styles.semibold}>
              {t('add_resource_title_description_tags')}
            </li>
            <li>
              <span className={styles.semibold}> {t('activate_public_visibility_in_community')}</span>
              <p>{t('choose_free_or_paid')}</p>
            </li>
            <li className={styles.semibold}>{t('click_save_and_publish')}</li>
          </ol>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('remember_when_publishing_you_share_only_configuration')}</p>
            </div>
          </div>
        </section>

        <section
          {...(!removeIds && { id: "publish_and_monetize_resources" })}
          ref={(el) => registerSectionRef && registerSectionRef("publish_and_monetize_resources")(el)}
        >
          <h3>{t('publish_and_monetize_resources')}</h3>
          <ul>
            <span>{t('facturagpt_allows_you_to_monetize')}</span>
            <li>{t('one_time_price_or_subscription')}</li>
            <li>{t('receive_payments_directly_to_your_account')}</li>
            <li>{t('view_statistics_usage_downloads_sales')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "community_recommendations" })}
          ref={(el) => registerSectionRef && registerSectionRef("community_recommendations")(el)}
        >
          <h3>{t('community_recommendations')}</h3>
          <ul>
            <li>{t('provide_real_value')}</li>
            <li>{t('describe_your_resource_well')}</li>
            <li>{t('keep_it_updated')}</li>
            <li>{t('be_transparent_about_limitations')}</li>
          </ul>
        </section>
      </div>

      <div>
        <RedirectionCategoryHelp
          SelectedCategory={"comunity"}
          articles={articles}
        />
      </div>
    </div>
  );
};

export default ControlPanel;