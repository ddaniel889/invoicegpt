import React, { useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";

import styles from "../HelpCenter.module.css";
import { ReactComponent as GreenDotsAppIcon } from "../../../assets/GreenDotsAppIcon.svg";

import { useTranslation } from "react-i18next";
import { ReactComponent as GreenExclamationIcon } from "../../../assets/GreenExclamationIcon.svg";
import { ReactComponent as ChatGpt } from "../../../assets/ChatGptWithBlackLine.svg";
import { ReactComponent as Gmail } from "../../../assets/gmail-icon.svg";
import { ReactComponent as Outlook } from "../../../assets/outlook-icon.svg";
import { ReactComponent as Drive } from "../../../assets/drive-icon.svg";
import { ReactComponent as SharePoint } from "../../../assets/icon_sharepoint.svg";
import { ReactComponent as Onedrive } from "../../../assets/onedrive-icon.svg";
import { ReactComponent as Dropbox } from "../../../assets/dropbox-icon.svg";
import { ReactComponent as Whatsapp } from "../../../assets/whatsapp-icon-green.svg";
import { ReactComponent as WIfi } from "../../../assets/WifiIcon.svg";
import { ReactComponent as Odoo } from "../../../assets/odooIcon.svg";
import { ReactComponent as Holded } from "../../../assets/HoldedCircleWhite.svg";
import { ReactComponent as GitLabIcon } from "../../../assets/GitlabIcon.svg";
import { ReactComponent as GoogleEarth } from "../../../assets/GoogleEarthIcon.svg";
import { ReactComponent as LinkedinIcon } from "../../../assets/linkedInIcon.svg";
import { ReactComponent as XamarinIcon } from "../../../assets/XamarinIcon.svg";
import { ReactComponent as GestionaEsPublico } from "../../../assets/WhiteGestionaEsPublicoCircle.svg";
import { ReactComponent as GoogleSheet } from "../../../assets/GoogleSheetIcon.svg";
import { ReactComponent as AdobeIcon } from "../../../assets/AdobeIcon.svg";
import { ReactComponent as Stripe } from "../../../assets/stripeIcon.svg";
import { ReactComponent as Shopify } from "../../../assets/shopify.svg";
import { ReactComponent as XmlIcon } from "../../../assets/XmlIcon.svg";
import { ReactComponent as CortanaIcon } from "../../../assets/cortanaIcon.svg";
import { ReactComponent as GoogleMapsIcon } from "../../../assets/googleMapsIcon.svg";
import { ReactComponent as GoogleCalenderIcon } from "../../../assets/GoogleCalenar-icon.svg";
import { ReactComponent as GoogleMeetIcon } from "../../../assets/googleMeet-icon.svg";
import { ReactComponent as MicrosoftTeamsIcon } from "../../../assets/MicrosoftTeams-icon.svg";
import { ReactComponent as ZohoIcon } from "../../../assets/ZohoIcon.svg";
import { ReactComponent as BrightData } from "../../../assets/brightDataNoBackground.svg";
import { ReactComponent as Perfios } from "../../../assets/PerfiosNoBackground.svg";
import { ReactComponent as ShipOverseas } from "../../../assets/shipoverseas-icon.svg";
import { ReactComponent as Dhl } from "../../../assets/DHL-icon.svg";
import { ReactComponent as Fedex } from "../../../assets/fedex-icon.svg";
import Solutions from "../../../components/Navbar/Solutions/Solutions";
import RedirectionCategoryHelp from "../RedirectionCategoryHelp";

const DocumentManagement = ({ setSelectedCategory, articles, removeIds = false, registerSectionRef }) => {
  const { t } = useTranslation("helpPage");

  const automatizeIcon = [
    { 'icon': <ChatGpt /> },
    { 'icon': <Gmail /> },
    { 'icon': <Outlook /> },
    { 'icon': <Drive /> },
    { 'icon': <SharePoint /> },
    { 'icon': <Onedrive /> },
    { 'icon': <Dropbox /> },
    { 'icon': <Whatsapp /> },
    { 'icon': <WIfi /> },
    { 'icon': <Odoo /> },
    { 'icon': <Holded /> },
    { 'icon': <GitLabIcon /> },
    { 'icon': <GoogleEarth /> },
    { 'icon': <GitLabIcon /> },
    { 'icon': <LinkedinIcon /> },
    { 'icon': <XamarinIcon /> },
    { 'icon': <GestionaEsPublico /> },
    { 'icon': <GoogleSheet /> },
    { 'icon': <AdobeIcon /> },
    { 'icon': <Stripe /> },
    { 'icon': <Shopify /> },
    { 'icon': <XmlIcon /> },
    { 'icon': <CortanaIcon /> },
    { 'icon': <GoogleMapsIcon /> },
    { 'icon': <GoogleCalenderIcon /> },
    { 'icon': <GoogleMeetIcon /> },
    { 'icon': <MicrosoftTeamsIcon /> },
    { 'icon': <ZohoIcon /> },
    { 'icon': <BrightData /> },
    { 'icon': <Perfios /> },
    { 'icon': <ShipOverseas /> },
    { 'icon': <Dhl /> },
    { 'icon': <Fedex /> }
  ];

  const errorTypes = [
    { "error": "api_error", "desc": t('api_error_description') },
    { "error": "card_error", "desc": t('card_error_description') },
    { "error": "idempotency_error", "desc": t('idempotency_error_description') },
    { "error": "invalid_request_error", "desc": t('invalid_request_error_description') }
  ];

  const httpStatusCodes = [
    { code: '200', status: "OK", message: t('http_200_ok') },
    { code: '400', status: "Bad Request", message: t('http_400_bad_request') },
    { code: '401', status: "Unauthorized", message: t('http_401_unauthorized') },
    { code: '402', status: "Request Failed", message: t('http_402_request_failed') },
    { code: '403', status: "Forbidden", message: t('http_403_forbidden') },
    { code: '404', status: "Not Found", message: t('http_404_not_found') },
    { code: '409', status: "Conflict", message: t('http_409_conflict') },
    { code: '424', status: "External Dependency Failed", message: t('http_424_external_dependency_failed') },
    { code: '429', status: "Too Many Requests", message: t('http_429_too_many_requests') },
    { code: '500, 502, 503, 504', status: "Server Errors", message: t('http_5xx_server_errors') }
  ];

  return (
    <div>
      <TemplateArticleHelp
        title={t("automations")}
        Icon={GreenDotsAppIcon}
        setSelectedCategory={setSelectedCategory}
        validate={false}
      />

      <div className={styles.SteepCategory}>
        <section>
          <h2>{t('automations')}</h2>
          <p>{t('automations_description')}</p>
        </section>

        <section {...(!removeIds && { id: "what_are_automations" })} ref={(el) => registerSectionRef && registerSectionRef("what_are_automations")(el)}>
          <h3>{t('what_are_automations')}</h3>
          <p>{t('automation_definition')}</p>

          <p>{t('system_workflow')}</p>
          <ul>
            <li><strong>{t('trigger')}</strong>: {t('example_trigger')}</li>
            <li><strong>{t('condition')}</strong>: {t('example_condition')}</li>
            <li><strong>{t('action')}</strong>: {t('example_action')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('example_flow')}</p>
            </div>
          </div>
          <h3 className={styles.textGray}>{t('what_is_api_action')}</h3>
          <p>{t('action_is_step_in_flow')}</p>
          <ul>
            <li>{t('create_classify_document')}</li>
            <li>{t('update_variable_table')}</li>
            <li>{t('send_notification_email')}</li>
            <li>{t('connect_external_app')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('automation_can_have_multiple_actions')}</p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "whyActiveToken" })} ref={(el) => registerSectionRef && registerSectionRef("whyActiveToken")(el)}>
          <h3 className={styles.textGray}>{t('why_need_active_token')}</h3>
          <p className={styles.inColumn}>
            <span>{t('token_is_security_key')}</span>
            <span>{t('without_token_automation_fails')}</span>
          </p>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>
                {t('tokens_are_consumed')}{' '}
                <a href="#" target="_blank">
                  {t('help_center_subscription')}
                </a>
              </p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "whatAreAutomationsFor" })} ref={(el) => registerSectionRef && registerSectionRef("whatAreAutomationsFor")(el)}>
          <h3 className={styles.textGray}>{t('what_are_automations_for')}</h3>
          <ul>
            <li>{t('automate_classification_tagging')}</li>
            <li>{t('generate_quotes_invoices')}</li>
            <li>{t('send_payment_reminders')}</li>
            <li>{t('update_table_records')}</li>
            <li>{t('orchestrate_data_between_apps')}</li>
            <li>{t('maintain_control_traceability')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('example_flow')}</p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "how_to_access_automations" })} ref={(el) => registerSectionRef && registerSectionRef("how_to_access_automations")(el)}>
          <h3>{t('how_to_access_automations')}</h3>
          <ol className={styles.olstyle}>
            <li>{t('from_sidebar_click_automations')}</li>
            <li>
              {t('shortcut')}: <kbd>⌘ + W</kbd> ({t('mac')}) {t('or')} <kbd>Shift + Ctrl + W</kbd> ({t('windows')})
            </li>
            <li>{t('from_chat_describe_flow')}</li>
          </ol>
        </section>

        <section {...(!removeIds && { id: "glossary" })} ref={(el) => registerSectionRef && registerSectionRef("glossary")(el)}>
          <h3>{t('glossary')}</h3>
          <ul>
            <li><span className={styles.semibold}>{t('token')}</span>: {t('glossary_token')}</li>
            <li><span className={styles.semibold}>{t('scenario')}</span>: {t('glossary_scenario')}</li>
            <li><span className={styles.semibold}>{t('trigger')}</span>: {t('glossary_trigger')}</li>
            <li><span className={styles.semibold}>{t('filters_conditions')}</span>: {t('glossary_filters_conditions')}</li>
            <li><span className={styles.semibold}>{t('operators')}</span>: {t('glossary_operators')}</li>
            <li><span className={styles.semibold}>{t('execute_action')}</span>: {t('glossary_action')}</li>
            <li><span className={styles.semibold}>{t('offset')}</span>: {t('glossary_offset')}</li>
            <li><span className={styles.semibold}>{t('data_mapper')}</span>: {t('glossary_data_mapper')}</li>
            <li><span className={styles.semibold}>{t('endpoint')}</span>: {t('glossary_endpoint')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('example_flow')}</p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "how_to_configure_automation" })} ref={(el) => registerSectionRef && registerSectionRef("how_to_configure_automation")(el)}>
          <h3>{t('how_to_configure_automation')}</h3>
          <ol className={styles.olstyle}>
            <li>
              <span className={styles.semibold}>{t('access_create_flow')}</span>
              <ul>
                <li>
                  {t('go_to_automations_sidebar_or_shortcut')}
                  <ul>
                    <li>⌘ + W (Mac)</li>
                    <li>Ctrl + Shift + W (Windows)</li>
                  </ul>
                </li>
                <li>{t('double_click_to_edit_or_new')}</li>
              </ul>
              <ul>
                <p className={styles.semibold}>{t('configuration_modes')}</p>
                <li>{t('conversational_ia_assistance')}</li>
                <li>{t('manual_mode')}</li>
              </ul>
              <div className={styles.card}>
                <GreenExclamationIcon />
                <div className={styles.cardContent}>
                  <p>
                    {t('start_flows_from_chat')}{' '}
                    <a href="#" target="_blank">
                      {t('help_center_agents')}
                    </a>
                  </p>
                </div>
              </div>
            </li>
            <li>
              <h4 className={styles.semibold}>{t('select_start_action_app')}</h4>
              <span className={styles.inColumn}>
                <span>{t('assign_clear_name_to_flow')}</span>
                <span>{t('choose_starting_point')}</span>
              </span>
              <ul>
                <li>Configurar desde el chat con prompts.</li>
                <li>Añadir manualmente acciones desde la interfaz visual.</li>
              </ul>
              <ul>
                <p className={styles.semibold}>Ejemplos de acciones de inicio:</p>
                <li>{t('send_emails_notifications')}</li>
                <li>{t('process_documents')}</li>
                <li>{t('connect_external_apps')}</li>
                <li>{t('update_table_records')}</li>
              </ul>
            </li>
            <li>
              <h4 className={styles.semibold}>{t('configure_key_data_identification')}</h4>
              <ul>
                <li>{t('select_trigger')}</li>
                <li>
                  {t('offset_time')}
                  <ul>
                    <li>{t('immediate_default')}</li>
                    <li>30 min, 1h, 6h, 12h</li>
                    <li>{t('no_offset_max_15min_delay')}</li>
                  </ul>
                </li>
              </ul>
              <div className={styles.card}>
                <GreenExclamationIcon />
                <div className={styles.cardContent}>
                  <p>{t('upload_sample_doc_auto_recognition')}</p>
                </div>
              </div>
            </li>
            <li>
              <h4 className={styles.semibold}>{t('add_conditions_advanced_filters')}</h4>
              <ol className={styles.olstyle}>
                <li>{t('click_add_rule')}</li>
                <li>{t('name_condition_descriptively')}</li>
                <li>{t('define_filters_manually_or_ia')}</li>
                <li>{t('save_filter')}</li>
              </ol>
            </li>
            <li>
              <h4 className={styles.semibold}>{t('data_mapper_field_mapping')}</h4>
              <p>{t('relate_fields_between_systems')}</p>
            </li>
            <li>
              <h4 className={styles.semibold}>{t('set_document_save_location')}</h4>
              <ul>
                <li>{t('define_destination_folder')}</li>
                <li className={styles.inColumn}>
                  <span>{t('customize_names_with_variables')}</span>
                  <span style={{ color: "#6E6E80" }}>[id], [title], [date], [contactid], [totalamount] [category], [status], [type], [workspace]</span>
                </li>
              </ul>
              <p className={styles.semibold}>{t('additional_options')}</p>
              <ul>
                <li>{t('document_category_status')}</li>
                <li>{t('add_color_notes_tags')}</li>
              </ul>
            </li>
            <li>
              <h4 className={styles.semibold}>{t('activate_notifications_alerts')}</h4>
              <ul>
                <span>{t('configure_auto_alerts')}</span>
                <li>{t('success_execution_message')}</li>
                <li>{t('errors_interruptions')}</li>
                <span>{t('compatible_channels')}</span>
              </ul>
            </li>
            <li>
              <h4 className={styles.semibold}>{t('customize_orchestrator_agent')}</h4>
              <ul>
                <span>{t('assign_flow_to_agent')}</span>
                <li>{t('only_agents_with_automation_active')}</li>
                <li>{t('in_multiagent_environments')}</li>
              </ul>
            </li>
            <li>
              <h4 className={styles.semibold}>{t('save_and_activate_automation')}</h4>
              <ul>
                <li>{t('click_save_to_confirm')}</li>
                <li>{t('flow_appears_as_active')}</li>
                <li>{t('you_can_pause_edit_duplicate')}</li>
              </ul>
            </li>
          </ol>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('tip_start_simple_add_logic')}</p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "external_app_integration" })} ref={(el) => registerSectionRef && registerSectionRef("external_app_integration")(el)}>
          <h3>{t('external_app_integration')}</h3>
          <p>{t('facturagpt_allows_connect_apps')}</p>
          <p>{t('each_connection_can_be_trigger_or_destination')}</p>

          <span>{t('connect_with')}</span>
          <ul>
            <li>{t('email')}: Gmail, Outlook</li>
            <li>{t('storage')}: Drive, Dropbox, SharePoint</li>
            <li>{t('erp_crm')}: SAP, Odoo, Salesforce, HubSpot</li>
            <li>{t('communication')}: Slack, Teams, WhatsApp</li>
            <li>{t('payments_banks')}: Stripe, Revolut, bancos locales</li>
          </ul>
          <div className={styles.AutomatizeIconContainer}>
            {automatizeIcon.map((icon) => (
              <div className={styles.AutomatizeIconContent}>
                {icon.icon}
              </div>
            ))}
          </div>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>
                {t('all_connections_managed_in')}{' '}
                <a href="#" target="_blank">
                  {t('settings')} > {t('connected_apps')}
                </a>
              </p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "addNewConnection" })} ref={(el) => registerSectionRef && registerSectionRef("addNewConnection")(el)}>
          <h3 className={styles.textGray}>{t('how_to_add_new_connection')}</h3>
          <ol className={styles.olstyle}>
            <li>
              <p className={styles.semibold}>{t('go_to_automations_new_or_from_chat')}</p>
              <div className={styles.card}>
                <GreenExclamationIcon />
                <div className={styles.cardContent}>
                  <p>
                    {t('visit')}
                    <a href="#" target="_blank">
                      {t('help_center_agents')}
                    </a>
                    {t('for_more_information')}
                  </p>
                </div>
              </div>
            </li>
            <li className={styles.semibold}>{t('choose_app_to_connect')}</li>
            <li className={styles.semibold}>{t('in_config_step_click_add_connection')}</li>
            <li className={styles.semibold}>{t('login_with_secure_token')}</li>
            <li className={styles.semibold}>{t('app_available_as_input_or_output')}</li>
          </ol>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('if_disconnect_app_associated_flows_stop')}</p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "connectionTypes" })} ref={(el) => registerSectionRef && registerSectionRef("connectionTypes")(el)}>
          <h3 className={styles.textGray}>{t('connection_types')}</h3>
          <h4>{t('automation_trigger_input')}</h4>
          <ul>
            <span>Ejemplos de eventos que activan un flujo automáticamente:</span>
            <li>{t('gmail_invoice_attachment')}</li>
            <li>{t('new_file_in_drive_folder')}</li>
            <li>{t('external_webhook_event')}</li>
            <li>{t('iot_monitoring_data')}</li>
          </ul>

          <h4>{t('automation_destination_output')}</h4>
          <ul>
            <span>Ejemplos de acciones finales del flujo:</span>
            <li>{t('save_to_dropbox_onedrive_drive')}</li>
            <li>{t('send_to_erp_crm')}</li>
            <li>{t('send_emails_notifications')}</li>
          </ul>

          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>
                {t('for_advanced_solutions_contact_team')}
              </p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "automation_management" })} ref={(el) => registerSectionRef && registerSectionRef("automation_management")(el)}>
          <h3>{t('automation_management')}</h3>
          <div className={styles.textGray}>{t('permissions_access_control')}</div>
          <ul>
            <span>¿Quién puede gestionar automatizaciones?</span>
            <li>{t('workspace_owner')} {t('full_control_all_automations')}</li>
            <li>{t('workspace_admin')} {t('create_edit_pause_delete')}</li>
            <li>{t('workspace_editor')} {t('create_modify_according_to_permissions')}</li>
            <span>{t('collaborators')}</span>
            <li>{t('can_view_use_if_connected')}</li>
            <li>{t('can_use_if_connected_agents')}</li>
            <li>{t('dont_edit_duplicate')}</li>
          </ul>

          <div className={styles.textGray}>{t('overview_automation_panel')}</div>
          <ul>
            <span>{t('each_row_shows_key_info')}</span>
            <li>{t('automation_name')}</li>
            <li>{t('assigned_orchestrator_agent')}</li>
            <li>{t('last_execution_date')}</li>
            <li>{t('status_active_inactive')}</li>
            <li>{t('connected_apps')}</li>
          </ul>

          <p>{t('you_can_sort_filter_by')}</p>
          <ul>
            <li>{t('flow_type_input_output')}</li>
            <li>{t('name')}</li>
            <li>{t('status')}</li>
            <li>{t('connected_app')}</li>
            <li>{t('last_execution_date')}</li>
          </ul>
        </section>

        <section {...(!removeIds && { id: "executionHistory" })} ref={(el) => registerSectionRef && registerSectionRef("executionHistory")(el)}>
          <h3>{t('execution_history')}</h3>
          <ul>
            <span>{t('open_saved_automation_for_details')}</span>
            <li>{t('complete_flow_configuration')}</li>
            <li>{t('counter_associated_automations')}</li>
            <li>{t('number_active_connections')}</li>
            <li>{t('current_status_and_workspaces')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>
                {t('all_flows_logged_in_activity')}{' '}
                <a href="https://tudominio.com/ayuda/actividad  " target="_blank">
                  {t('help_center_activity')}
                </a>
                {t('audit_and_diagnose_real_time')}
              </p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "availableActionsMenu" })} ref={(el) => registerSectionRef && registerSectionRef("availableActionsMenu")(el)}>
          <h3 className={styles.textGray}>{t('available_actions_menu')}</h3>
          <ul>
            <li>{t('edit')}→ {t('modify_flow_apply_immediately')}</li>
            <li>{t('duplicate')}→ {t('create_exact_copy_suffix')}</li>
            <li>{t('deactivate')}→ {t('pause_execution_temporarily')}</li>
            <li>{t('delete')}→ {t('permanently_delete_automation')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('only_owner_admin_can_delete')}</p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "automate_from_agent_conversations" })} ref={(el) => registerSectionRef && registerSectionRef("automate_from_agent_conversations")(el)}>
          <h3>{t('automate_from_agent_conversations')}</h3>
          <p>{t('facturagpt_allows_agents_to_execute')}</p>

          <div className={styles.textGray}>{t('what_can_you_do_from_chat')}</div>
          <ul>
            <li>{t('create_execute_flows_natural_language')}</li>
            <li>{t('use_at_variables_in_real_time')}</li>
            <li>{t('assign_automations_to_orchestrator')}</li>
          </ul>

          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <div className={styles.inColumn}>
                <span>
                  {t('more_info_in')}{' '}
                  <a href="https://tudominio.com/ayuda/agentes  " target="_blank">
                    {t('help_center_agents')}
                  </a>
                </span>
                <span>{t('if_api_not_available_contact_sales')}</span>
              </div>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "enableOrchestratorAgents" })} ref={(el) => registerSectionRef && registerSectionRef("enableOrchestratorAgents")(el)}>
          <h3 className={styles.textGray}>{t('how_to_enable_orchestrator_agents')}</h3>
          <span>{t('give_agents_automation_power_two_ways')}</span>
          <ol>
            <li>
              <span>{t('from_automation_config')}</span>
              <ul>
                <li>{t('select_agent_that_can_run_flow')}</li>
              </ul>
            </li>
            <li>
              <span>{t('from_agent_config')}</span>
              <ul>
                <li>{t('go_to_capabilities_activate_automate')}</li>
                <li>{t('active_option_atomatize')}</li>
                <li>{t('selecte_what_automatize_permiss')}</li>
              </ul>
            </li>
          </ol>
        </section>

        <section {...(!removeIds && { id: "common_errors_and_optimization_tips" })} ref={(el) => registerSectionRef && registerSectionRef("common_errors_and_optimization_tips")(el)}>
          <h3>{t('common_errors_and_optimization_tips')}</h3>
          <div className={styles.textGray}>{t('common_errors')}</div>
          <ul>
            <li>{t('expired_or_disconnected_token')}</li>
            <li>{t('too_generic_conditions')}</li>
            <li>{t('incorrect_field_mapping')}</li>
            <li>{t('inactive_automation')}</li>
          </ul>

          <div className={styles.tableWrapper}>
            <table className={styles.customTable}>
              <colgroup>
                <col span="1" style={{ width: '200px' }} />
                <col span="1" style={{ width: 'auto' }} />
              </colgroup>
              <thead>
                <tr>
                  <th colSpan={2}>{t('ERROR TYPES')}</th>
                </tr>
              </thead>
              <tbody>
                {errorTypes.map((error) => (
                  <tr>
                    <td>
                      <div className={styles.tdGroup}>
                        {error.error}
                      </div>
                    </td>
                    <td>{error.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.customTable}>
              <colgroup>
                <col span="1" style={{ width: '170px' }} />
                <col span="1" style={{ width: 'auto' }} />
                <col span="1" style={{ width: 'auto' }} />
              </colgroup>
              <thead>
                <tr>
                  <th colSpan={3}>{t('HTTP Status Code Summary')}</th>
                </tr>
              </thead>
              <tbody>
                {httpStatusCodes.map((http) => (
                  <tr>
                    <td>
                      <div className={styles.semibold}>
                        {http.code}
                      </div>
                    </td>
                    <td>{http.status}</td>
                    <td>{http.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section {...(!removeIds && { id: "bestPractices" })} ref={(el) => registerSectionRef && registerSectionRef("bestPractices")(el)}>
          <h3 className={styles.textGray}>{t('best_practices')}</h3>
          <ul>
            <li>{t('use_clear_names_for_automations')}</li>
            <li>{t('reuse_saved_automations')}</li>
            <li>{t('start_simple_one_trigger_one_action')}</li>
            <li>{t('test_each_flow_before_activating')}</li>
            <li>{t('enable_error_notifications_for_critical')}</li>
            <li>{t('combine_with_agents_for_flexibility')}</li>
            <li>{t('set_specific_rules_to_avoid_errors')}</li>
            <li>{t('monitor_execution_from_panel')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <div className={styles.inColumn}>
                <p>{t('if_api_not_available_contact_sales')}</p>
              </div>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "practical_examples" })} style={{ overflow: "auto" }} ref={(el) => registerSectionRef && registerSectionRef("practical_examples")(el)}>
          <h3 className={styles.semibold}>{t("practical_examples")}</h3>
          <Solutions
            showSolutions={true}
            totalScreen={false}
          />
        </section>
      </div>

      <div>
        <RedirectionCategoryHelp
          SelectedCategory={"automatize"}
          articles={articles}
        />
      </div>
    </div>
  );
};

export default DocumentManagement;