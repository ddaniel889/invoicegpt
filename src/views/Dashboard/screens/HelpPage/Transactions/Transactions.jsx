import React, { useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";

import { ReactComponent as TransactionsGreenIcon } from "../../../assets/TransactionsGreenIcon.svg";
import { useTranslation } from "react-i18next";
import { ReactComponent as GreenExclamationIcon } from "../../../assets/GreenExclamationIcon.svg";
import { ReactComponent as DocIconBlue } from "../../../assets/docIconBlue.svg";
import { ReactComponent as TableBlackIcon } from "../../../assets/tableBlackIcon.svg";
import RedirectionCategoryHelp from "../RedirectionCategoryHelp";

import styles from "../HelpCenter.module.css";

const Transactions = ({ setSelectedCategory, articles, removeIds = false, registerSectionRef }) => {
  const { t } = useTranslation("helpPage");

  return (
    <div>
      <TemplateArticleHelp
        title={t("system_activity")}
        Icon={TransactionsGreenIcon}
        setSelectedCategory={setSelectedCategory}
        validate={false}
      />

      <div className={styles.SteepCategory}>
        <section>
          <div
            {...(!removeIds && { id: "What_is_system_activity" })}
            ref={(el) => registerSectionRef && registerSectionRef("What_is_system_activity")(el)}
          >
            <h2>{t('system_activity')}</h2>
            <p>{t('system_activity_description')}</p>
            <div className={styles.card}>
              <GreenExclamationIcon />
              <div className={styles.cardContent}>
                <p>{t('everything_stored_with_date_user_action')}</p>
              </div>
            </div>
          </div>

          <h3
            {...(!removeIds && { id: "main_functions" })}
            ref={(el) => registerSectionRef && registerSectionRef("main_functions")(el)}
          >
            {t('main_functions')}
          </h3>

          <ul>
            <span>{t('from_activity_section_you_can')}</span>
            <li>{t('view_real_time_actions_notifications')}</li>
            <li>{t('visualize_automated_tasks_daily_weekly_monthly')}</li>
            <li>{t('receive_alerts_for_processes_relevant_info')}</li>
            <li>{t('access_complete_log_list')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('each_workspace_has_own_activity')}</p>
            </div>
          </div>
        </section>

        <section
          {...(!removeIds && { id: "activity_agenda" })}
          ref={(el) => registerSectionRef && registerSectionRef("activity_agenda")(el)}
        >
          <h3>{t('activity_agenda')}</h3>
          <p>{t('each_event_shows')}</p>
          <ul>
            <li>{t('exact_date_time')}</li>
            <li>{t('responsible_user')}</li>
            <li>{t('action_performed')}</li>
            <li>{t('direct_link_to_affected_resource')}</li>
            <li>{t('status_success_error_pending')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('tip_use_searcher_to_filter_by_user_or_resource')}</p>
            </div>
          </div>
          <p>
            {t('notification_settings_in')}{' '}
            <a href="#" target="_blank">
              {t('settings')} &gt; {t('account')}
            </a>
          </p>
        </section>

        <section
          {...(!removeIds && { id: "activity_recorded" })}
          ref={(el) => registerSectionRef && registerSectionRef("activity_recorded")(el)}
        >
          <h3>{t('what_is_recorded_in_activity')}</h3>
          <p>{t('activity_shows_chronological_timeline')}</p>
          <ul>
            <li>{t('document_creation_upload_edit_delete')}</li>
            <li>{t('automations_successful')}</li>
            <li>{t('dates_names_locations_folders_tags')}</li>
            <li>{t('agent_actions_programmed_responses')}</li>
          </ul>

          <ul>
            <span className={styles.semibold}>{t('why_is_it_important')}</span>
            <li>{t('audit_actions_clearly')}</li>
            <li>{t('identify_incidents_or_blocks')}</li>
            <li>{t('prepare_fiscal_audits_comply_policies')}</li>
          </ul>

          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('tip_use_searcher_to_filter_by_user_role_notification')}</p>
            </div>
          </div>
          <p>
            {t('notification_settings_in')}{' '}
            <a href="#" target="_blank">
              {t('settings')} &gt; {t('account')}
            </a>
          </p>
        </section>

        <section
          {...(!removeIds && { id: "activity_timeline" })}
          ref={(el) => registerSectionRef && registerSectionRef("activity_timeline")(el)}
        >
          <h3>{t('activity_timeline')}</h3>
          <p>{t('allows_chronological_view_all_actions')}</p>
          <p>{t('each_notification_includes')}</p>
          <ul>
            <li>{t('action_type')}</li>
            <li>{t('responsible_user')}</li>
            <li>{t('date_time')}</li>
            <li>{t('affected_object')}</li>
          </ul>

          <ul>
            <span className={styles.semibold}>{t('in_each_record_you_can')}</span>
            <li>{t('view_complete_details')}</li>
            <li>{t('open_linked_documents')}</li>
            <li>{t('share_secure_links')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "activityCalendar" })}
          ref={(el) => registerSectionRef && registerSectionRef("activityCalendar")(el)}
        >
          <h3>{t('activity_calendar')}</h3>
          <ul>
            <span>{t('three_visualization_modes_available')}</span>
            <li>{t('day_view')}→{t('detailed_operational_planning')}</li>
            <li>{t('week_view')}→ {t('workload_control')}</li>
            <li>{t('month_view')}→ {t('accounting_closure_reviews_planning')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "notification_types" })}
          ref={(el) => registerSectionRef && registerSectionRef("notification_types")(el)}
        >
          <h3>{t('notification_types')}</h3>
          <span>{t('facturagpt_sends_real_time_notifications_about')}</span>

          <h3>{t('workspaces')}</h3>
          <ul>
            <li>{t('invitations_to_new_workspaces')}</li>
            <li>{t('plan_limit_reached')}</li>
            <li>{t('uses_or_sales_in_community')}</li>
          </ul>
          <div className={styles.containerNotificationCard}>
            <div className={styles.contentNotificationCard}>
              <div className={styles.InLine} style={{ justifyContent: "space-between", fontSize: "9px" }}>
                <div className={styles.InLine}>
                  <div className={styles.iconNotificationU}><p>U</p></div>
                  <div className={styles.negrita}>{t('user_name')}</div>
                  <div style={{ color: "#6E6E80" }}>{t('invite_you')}</div>
                  <div className={styles.negrita}>{t('workspace')}</div>
                  <div style={{ color: "#6E6E80" }}>{t('how')}</div>
                  <div className={styles.negrita}>{t('rol')}</div>
                </div>
                <div className={styles.InLine} style={{ fontSize: "9px" }}>
                  <button className={styles.buttonGreen}>{t('accept_invitation')}</button>
                  <div style={{ color: "#6E6E80" }}>570d</div>
                </div>
              </div>
            </div>
          </div>

          <h3>{t('automations')}</h3>
          <ul>
            <li>{t('successful_execution')}</li>
            <li>{t('execution_errors')}</li>
          </ul>
          <div className={styles.containerNotificationCard}>
            <div className={styles.contentNotificationCard}>
              <div className={styles.InLine} style={{ justifyContent: "space-between", fontSize: "9px" }}>
                <div className={styles.InLine}>
                  <div className={styles.iconNotification}></div>
                  <div className={styles.negrita}>{t('workflow')}</div>
                  <div style={{ color: "#6E6E80" }}>{t('error_failed')}</div>
                  <div className={styles.negrita}>{t('api_name')}</div>
                </div>
                <div className={styles.InLine} style={{ fontSize: "9px" }}>
                  <button className={styles.buttonRed}>{t('errorNotification')}</button>
                  <div style={{ color: "#6E6E80" }}>570d</div>
                </div>
              </div>
            </div>
          </div>

          <h3>{t('agents')}</h3>
          <ul>
            <li>{t('agent_messages')}</li>
            <li>{t('automation_execution')}</li>
            <li>{t('community_publications')}</li>
            <li>{t('plan_merge_limit_reached')}</li>
          </ul>
          <div className={styles.containerNotificationCard}>
            <div className={styles.contentNotificationCard}>
              <div className={styles.InLine} style={{ justifyContent: "space-between", fontSize: "9px" }}>
                <div className={styles.InLine}>
                  <div className={styles.overlapcircles}>
                    <div className={`${styles.iconNotificationU} ${styles.circle}`}><p>U</p></div>
                    <div className={`${styles.secondary} ${styles.circle}`}>
                      <span className={styles.iconNotification} style={{ width: "auto", height: "auto" }}></span>
                    </div>
                  </div>
                  <div className={styles.negrita}>{t('user_name')}</div>
                  <div style={{ color: "#6E6E80" }}>{t('delete_agent')}</div>
                  <div className={styles.negrita}>{t('agent_name')}</div>
                </div>
                <div className={styles.InLine} style={{ fontSize: "9px" }}>
                  <div style={{ color: "#6E6E80" }}>570d</div>
                </div>
              </div>
            </div>
          </div>

          <h3>{t('documents')}</h3>
          <ul>
            <li>{t('upload_new_documents')}</li>
            <li>{t('status_changes_annotations')}</li>
            <li>{t('approvals')}</li>
            <li>{t('deletions')}</li>
          </ul>
          <div className={styles.containerNotificationCard}>
            <div className={styles.contentNotificationCard}>
              <div className={styles.InLine} style={{ justifyContent: "space-between", fontSize: "8px" }}>
                <div className={styles.InLine}>
                  <div className={styles.overlapcircles}>
                    <div className={`${styles.iconNotificationU} ${styles.circle}`}><p>U</p></div>
                    <div className={`${styles.secondary} ${styles.circle}`}><DocIconBlue /></div>
                  </div>
                  <div className={styles.negrita}>{t('user_name')}</div>
                  <div style={{ color: "#6E6E80" }}>{t('has_create_facturable')}</div>
                  <div className={styles.negrita}>{t('doc_title')}</div>
                  <div style={{ color: "#6E6E80" }}>{t('in')}</div>
                  <div className={styles.negrita}>{t('ubication')}</div>
                </div>
                <div className={styles.InLine} style={{ fontSize: "10px" }}>
                  <div style={{ color: "#29ad8d" }}>{t("view_file")}</div>
                  <div style={{ color: "#6E6E80" }}>570d</div>
                </div>
              </div>
            </div>
          </div>

          <h3>{t('tables')}</h3>
          <ul>
            <li>{t('new_tables_created')}</li>
            <li>{t('updates')}</li>
            <li>{t('deletions')}</li>
          </ul>
          <div className={styles.containerNotificationCard}>
            <div className={styles.contentNotificationCard}>
              <div className={styles.InLine} style={{ justifyContent: "space-between", fontSize: "9px" }}>
                <div className={styles.InLine}>
                  <div className={styles.overlapcircles}>
                    <div className={`${styles.iconNotificationU} ${styles.circle}`}><p>U</p></div>
                    <div className={`${styles.secondary} ${styles.circle}`}><TableBlackIcon /></div>
                  </div>
                  <div className={styles.negrita}>{t('user_name')}</div>
                  <div style={{ color: "#6E6E80" }}>{t('has_create_table')}</div>
                  <div className={styles.negrita}>{t('table_name')}</div>
                </div>
                <div className={styles.InLine} style={{ fontSize: "9px" }}>
                  <div style={{ color: "#6E6E80" }}>570d</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          {...(!removeIds && { id: "reception_options" })}
          ref={(el) => registerSectionRef && registerSectionRef("reception_options")(el)}
        >
          <h3>{t('how_to_receive_notifications')}</h3>
          <ul>
            <span>{t('you_can_configure_reception_via')}</span>
            <li>{t('internal_plus_email_real_time')}</li>
            <li>{t('internal_only_default')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "usage_recommendations" })}
          ref={(el) => registerSectionRef && registerSectionRef("usage_recommendations")(el)}
        >
          <h3>{t('usage_recommendations')}</h3>
          <ul>
            <li>{t('use_agenda_to_monitor_specific_tasks_recent_flows')}</li>
            <li>{t('use_calendar_for_weekly_reviews_workload_distribution')}</li>
            <li>{t('use_kanban_coming_soon_for_visual_project_tracking')}</li>
            <li>{t('sync_with_google_outlook_for_full_visibility')}</li>
            <li>{t('consider_activity_as_official_audit_record')}</li>
          </ul>
        </section>
      </div>

      <div>
        <RedirectionCategoryHelp
          SelectedCategory={"activity"}
          articles={articles}
        />
      </div>
    </div>
  );
};

export default Transactions;