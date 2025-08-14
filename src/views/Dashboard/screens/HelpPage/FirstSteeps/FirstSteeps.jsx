import React, { useEffect, useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "./FirstSteeps.module.css";
import { ReactComponent as SettingGreenIcon } from "../../../assets/SettingGreenIcon.svg";
import { ReactComponent as SettingGrayIcon } from "../../../assets/SettingGrayIcon.svg";
import { ReactComponent as GrayDotsAppIcon } from "../../../assets/GrayDotsAppIcon.svg";
import { ReactComponent as ConectionsGrayIcon } from "../../../assets/ConectionsGrayIcon.svg";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";
import { ReactComponent as ShortCutIcon } from "../../../assets/ShortcutsIcon.svg";
import { useTranslation } from "react-i18next";
import { ReactComponent as GreenExclamationIcon } from "../../../assets/GreenExclamationIcon.svg";

const YourAccount = ({setSelectedCategory, setSelectedSubCategory}) => {
  const { t } = useTranslation("helpPage");
  const [activeArticles, setActiveArticles] = useState({
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
    6: true,
  });
  
const shortcuts = [
  {
    keys: ['⌘', 'Shift', 'Ctrl', 'S'],
    action: 'Ajustes',
  },
  {
    keys: ['⌘', 'Shift', 'Ctrl', 'space'],
    action: 'Chat',
    hasIcon: true,
  },
  {
    keys: ['⌘', 'Shift', 'Ctrl', 'W'],
    action: 'Lista de Workspaces',
  },
  {
    keys: ['Shift', 'Alt', 'D'],
    action: 'Nuevo documento',
    hasIcon: true,
  },
  {
    keys: ['⌘', 'Shift', 'Ctrl', 'H'],
    action: 'Panel',
  },
  {
    keys: ['Shift', 'Alt', 'A'],
    action: 'Nuevo Activo',
    hasIcon: true,
  },
  {
    keys: ['⌘', 'Shift', 'Ctrl', 'A'],
    action: 'Agents',
  },
  {
    keys: ['Shift', 'Alt', 'C'],
    action: 'Nuevo contacto',
    hasIcon: true,
  },
  {
    keys: ['⌘', 'Shift', 'Ctrl', 'F'],
    action: 'Workflows',
  },
  {
    keys: ['⌘', 'Ctrl', 'J'],
    action: 'Modo oscuro',
  },
  {
    keys: ['⌘', 'Shift', 'Ctrl', 'T'],
    action: 'Tablas',
  },
];

  
  const renderKey = (key) => {
  if (key === 'cmd') return '⌘';
  if (key === 'shift') return '⇧';
  if (key === 'ctrl') return '⌃';
  if (key === 'alt') return '⌥';
  if (key === 'space') return '␣';
  return key;
};

  return (
    <div>
      <TemplateArticleHelp
           title={t("firstSteeps")}
        Icon={SettingGreenIcon}
        setSelectedCategory={setSelectedCategory}
      />
        <div id="createAccountAndActivateFirstToken" >
          <div className={styles.subtitle}>
            {t('createAccountAndActivateFirstToken')}
          </div>

          <div className={styles.SteepCategory}>
            <h4>{t('steeptoregister')}:</h4>
            <ol className={styles.olstyle}>
              <li>
                <h3>{t('accesstoregisterpage')}</h3>
                <ul>
                  <li>
                    {t('enterIn')} <a href="https://facturagpt.com" target="_blank" rel="noopener noreferrer">facturagpt.com</a> {t('doClick')}
                  </li>
                </ul>
              </li>

              <li>
                <h3>{t('completFormRegister')}</h3>
                <ul>
                  <li>{t('introduceFullNameAndGmail')}</li>
                  <li>{t('createPassoword')}</li>
                  <li>{t('TermsAndCondition')}</li>
                  <li>{t('pulseNewAccount')}</li>
                </ul>
              </li>

              <li>
                <h3>{t('ConfirmGmail')}</h3>
                <ul>
                  <li>{t('beforeToRegister')}</li>
                  <li>{t('copyAndPasteScreenCode')}</li>
                </ul>
                
                <p><strong>{t('ifDonFindGmail')}</strong></p>
                <ul>
                  <li>{t('checkSpam')}</li>
                  <li>{t('ifDontRecive')}</li>
                </ul>
              </li>

              <li>
                <h3>{t('readyToConfig')}</h3>
              </li>
            </ol>
          <div className={styles.card}>
            <div>
              <GreenExclamationIcon/>
            </div>
            <div className={styles.cardContent}>
              <h4>{t('startNow')}</h4>
              <p>
                {t('getInGPTandSuscribe')}
                <br />
                
                {t('choosePLan')}
                 {' '}
                <a href="https://facturagpt.com/pricing" target="_blank" rel="noopener noreferrer">
                  facturagpt.com/pricing
                </a>.
                <br />
                {t('gestionSuscription')}
                 {''}
                <a href="/help/subscription" target="_blank" rel="noopener noreferrer">
                  {t('helpCentrerAndSubs')}
                </a>.
              </p>
            </div>
          </div>
          <div className={styles.secondarySubTitle} >{t('firstepsBeforeRegister')}</div>
          <ol className={styles.olstyle}>
            <li>
              <h3>{t('createNewWorskpace')}</h3>
              <p>{t('OperationCenter')}</p>
              <ul>
                <li>{t('nameIdentificative')}</li>
                <li>{t('CustomImageOrIcon')}</li>
                <li>{t('CustomOwnerRol')}</li>
              </ul>
              <p>{t('InviteTeamDocandAutomatize')}</p>
            </li>
            <li>
              <h3>{t('activate_first_ai_token_title')}</h3>
              <p>{t('activate_first_ai_token_description')}</p>

              <div className={styles.secondarySubTitle}>{t('where_enter_token_title')}</div>
              <p>{t('three_ways_to_connect_token')}</p>
              <ol className={styles.olstyle}>
                <li>
                  <p><strong>{t('from_general_settings')}</strong></p>
                  <p>{t('go_to_settings_general_llms_tokens')}</p>
                  <p>{t('click_enter_token_select_model')}</p>
                </li>
                <li>
                  <p><strong>{t('from_connected_apps')}</strong></p>
                  <p>{t('go_to_settings_connected_apps')}</p>
                  <p>{t('manage_connected_models_change_add_tokens')}</p>
                </li>
                <li>
                  <p><strong>{t('directly_from_chat_openai_only')}</strong></p>
                  <p>{t('paste_token_in_chat_auto_detect')}</p>
                  <p>{t('only_available_for_openai_for_now')}</p>
                </li>
              </ol>

              <div className={styles.secondarySubTitle}>{t('where_get_my_token_title')}</div>
              <p><strong>{t('for_openai')}</strong></p>
              <ul>
                <li>{t('openai_api_key')}:
                  <a href="https://platform.openai.com/account/api-keys" target="_blank" rel="noopener noreferrer">
                    https://platform.openai.com/account/api-keys
                  </a>
                </li>
                <li>{t('organization_id_if_required')}:
                  <a href="https://platform.openai.com/account/org-settings" target="_blank" rel="noopener noreferrer">
                    https://platform.openai.com/account/org-settings
                  </a>
                </li>
                <li>{t('how_much_does_it_cost')}:
                  <a href="https://openai.com/pricing" target="_blank" rel="noopener noreferrer">
                    {t('openai_pricing')}
                  </a>
                </li>
                <li>{t('guide_to_models_and_usage')}:
                  <a href="https://platform.openai.com/docs/models/model-reasoning" target="_blank" rel="noopener noreferrer">
                    {t('reasoning_models_guide')}
                  </a>
                </li>
              </ul>

              <p><strong>{t('for_other_models_claude_gemini_etc')}</strong></p>
              <ul>
                <li>{t('soon_manage_tokens_in_panel_beta_support')}</li>
              </ul>
              
              <div className={styles.secondarySubTitle}>{t('what_now_title')}</div>
              <p>{t('once_token_connected_use_all_ai_features')}</p>
              <div className={styles.card}>
                <div>
                  <GreenExclamationIcon />
                </div>
                <div className={styles.cardContent}>
                  <p className={styles.inline}>
                    <h4>{t('have_questions')}</h4>
                    {t('visit_help_center_add_token')}:
                    <a href="/help/chat-ia/add-token" target="_blank">
                      {t('help_center_chat_ai_add_token')}
                    </a>
                  </p>
                </div>
              </div>
            </li>
            <li>
              <h3>{t('upload_first_document_title')}</h3>
              <p>{t('you_can_do_it_in_several_ways')}</p>
              <ul>
                <li>{t('click_upload_document_if_you_have_file')}</li>
                <li>{t('use_new_document_to_generate_with_ai')}</li>
                <li>
                  {t('if_you_want_to_automate_from_start_visit')}:
                  <p>{t('help_center_workflow_automatic_upload')}</p>
                </li>
              </ul>
              <p>{t('any_uploaded_file_can_be_structured_labeled_automated')}</p>
            </li>

            <li>
              <h3>{t('activate_first_workflow_title')}</h3>
              <p>{t('start_automating_repetitive_tasks_with_ai')}</p>
              <p>{t('you_can_do_it_in_two_ways')}</p>
              <ol className={styles.olstyle}>
                <ul>
                  <li>
                    <p><strong>{t('from_chat')}</strong>: {t('describe_what_to_automate_get_step_by_step_proposal')}</p>
                    <ul>
                      <li>{t('connect_source_email_drive_table_etc')}</li>
                      <li>{t('define_conditions_amount_document_type_sender')}</li>
                      <li>{t('choose_actions_send_save_label_generate_doc')}</li>
                      <li>{t('connect_apis_or_endpoints_if_needed')}</li>
                    </ul>
                  </li>
                  <li>
                    <p><strong>{t('from_workflows_panel')}</strong>: {t('create_steps_manually_with_visual_control')}</p>
                  </li>
                </ul>
                <div className={styles.card}>
                  <div>
                    <GreenExclamationIcon />
                  </div>
                  <div className={styles.cardContent}>
                    <p>
                      {t('learn_how_step_by_step_at')}:
                      <a href="/help/workflow/create-first" target="_blank">
                        {t('help_center_workflow_create_first')}
                      </a>
                      <br />
                      <strong>{t('important')}</strong>: {t('chat_guides_but_setup_must_be_reviewed_before_activation')}
                    </p>
                  </div>
                </div>
              </ol>
            </li>

            <li>
              <h3>{t('enable_dark_mode_if_work_at_night')}</h3>
              <p>{t('go_to_settings_dark_mode_or_use_shortcut')} (⌘) Ctrl + J</p>
            </li>
          </ol>
        </div>
    </div>

    <div className={styles.SteepCategory}  id="whatIsFacturaGPT">
      <div className={styles.subtitle}>{t('whatIsFacturaGPT')}</div>
      <p>{t('facturagpt_is_a_saas_platform_that_allows_you_to')}</p>
      <ul>
        <li>{t('automate_document_management_invoices_quotes_receipts')}</li>
        <li>{t('extract_classify_and_process_data_with_ai_no_code')}</li>
        <li>{t('create_custom_workflows')}</li>
        <li>{t('use_intelligent_systems_that_converse_network_and_automate_tasks')}</li>
        <li>{t('centralize_operations_in_tables_dashboards_and_calendars')}</li>
      </ul>

      <p>{t('who_is_it_for')}</p>
      <p>{t('businesses_of_all_sizes_freelancers_finance_legal_hr_teams')}</p>

      <div className={styles.card}>
        <div>
          <GreenExclamationIcon />
        </div>
        <div className={styles.cardContent}>
          <p>{t('ready_to_get_started')}</p>
          <p>
            {t('go_to')}{" "}
            <a href="https://facturagpt.com" target="_blank" rel="noopener noreferrer">
              facturagpt.com
            </a>
            , {t('create_your_account_and_activate_first_token_to_start_automating')}
          </p>
        </div>
      </div>

      <h4>{t('why_sign_up_for_facturagpt')}</h4>
      <p>
        {t('facturagpt_allows_you_to_automate_invoice_expense_document_management_with_generative_ai_quickly_securely_at_scale')}
      </p>

      <h3>{t('registering_your_account_is_the_first_step_to')}</h3>
      <ul className={styles.padUl}>
        <li>{t('reduce_repetitive_manual_tasks')}</li>
        <li>{t('have_control_over_invoices_documents_in_one_place')}</li>
        <li>{t('set_up_automations_that_save_time_and_reduce_errors')}</li>
      </ul>

      <p>
        {t('facturagpt_is_an_ai_based_document_and_financial_automation_platform_in_this_section_you_ll_learn_to_create_account_activate_token_create_documents_and_workflows_without_code')}<br />
      </p>
      <p>
        {t('this_section_is_designed_to_guide_you_step_by_step_until_you_confidently_achieve_your_first_automations_everything_you_need_to_get_started')}
      </p>
  </div>
  <div id="tourWorkspace">
      <div className={styles.subtitle}>
        {t('tourWorkspace')}
      </div>
      <div className={styles.SteepCategory}>
        <h3>{t('key_sections_of_sidebar_menu')}</h3>
        <ul>
          <li>
            <strong>{t('agents_and_conversations')}</strong>: {t('autonomous_multiagent_systems_with_generative_ai_for_querying_and_automating_your_data')}
          </li>
          <li>
            <strong>{t('documents')}</strong>: {t('upload_generate_and_classify_key_documents')}
          </li>
          <li>
            <strong>{t('tables')}</strong>: {t('structured_data_such_as_documents_contacts_assets_and_custom_tables')}
          </li>
          <li>
            <strong>{t('workflows')}</strong>: {t('no_code_automations_via_chat_or_manual_setup')}
          </li>
          <li>
            <strong>{t('activity')}</strong>: {t('calendar_of_notifications_tasks_coming_soon_and_audit_trail')}
          </li>
          <li>
            <strong>{t('dashboard')}</strong>: {t('visualize_expenses_income_metrics_and_more')}
          </li>
          <li>
            <strong>{t('more')}</strong>: {t('more_allows_you_to_add_what_you_need_to_activate_and_use_platform_tools')}
          </li>
        </ul>
      </div>
      <div className={styles.gptVideo}>VIDEO</div>
  </div>
  <div id="activeYourFirstIAgent">
      <div className={styles.subtitle}>
        {t('activeYourFirstIAgent')}
      </div>
      <div className={styles.SteepCategory}>
                  
          <div className={styles.SteepCategory}>
            <h3>{t('key_sections_of_sidebar_menu')}</h3>
            <ul>
              <li>
                <strong>{t('agents_and_conversations')}</strong>: {t('autonomous_multiagent_systems_with_generative_ai_for_querying_and_automating_your_data')}
              </li>
              <li>
                <strong>{t('documents')}</strong>: {t('upload_generate_and_classify_key_documents')}
              </li>
              <li>
                <strong>{t('tables')}</strong>: {t('structured_data_such_as_documents_contacts_assets_and_custom_tables')}
              </li>
              <li>
                <strong>{t('workflows')}</strong>: {t('no_code_automations_via_chat_or_manual_setup')}
              </li>
              <li>
                <strong>{t('activity')}</strong>: {t('calendar_of_notifications_tasks_coming_soon_and_audit_trail')}
              </li>
              <li>
                <strong>{t('dashboard')}</strong>: {t('visualize_expenses_income_metrics_and_more')}
              </li>
              <li>
                <strong>{t('more')}</strong>: {t('more_allows_you_to_add_what_you_need_to_activate_and_use_platform_tools')}
              </li>
            </ul>
          </div>
          
      </div>
  </div>
  <div id="automatizeWorkflow">
    <div className={styles.subtitle}>
        {t('automatizeWorkflow')}
    </div>

   <div className={styles.SteepCategory}>
      <p>{t('workflows_allow_you_to_automate_tasks_like')}</p>

      <h3>{t('how_to_get_started')}</h3>

      <ol className={styles.olstyle}>
        <li>
          <strong>{t('choose_how_to_configure_it')}</strong>
          <p>{t('you_have_two_ways_to_start')}</p>

          <ul>
            <li>
              <strong>{t('from_chat')}</strong>
              {t('describe_what_to_automate_in_natural_language_example')}
              {t('initial_step_by_step_proposal_will_be_generated_but_you_must_configure_each_block_manually')}
              <ul>
                <li>{t('connect_data_source_email_drive_table')}</li>
                <li>{t('define_conditions_and_set_actions')}</li>
                <li>{t('connect_apis_or_endpoints_if_applicable')}</li>
              </ul>
            </li>

            <li>
              <strong>{t('from_workflows_panel')}</strong>
              {t('go_to')} <strong>{t('workflows_new_workflow')}</strong> {t('and_create_each_step_visually_with_full_control_over_conditions_fields_filters_outputs')}
            </li>
          </ul>
        </li>

        <li>
          <strong>{t('connect_data_source')}</strong>
          <p>{t('choose_which_element_will_trigger_the_workflow')}</p>
          <ul>
            <li>{t('uploaded_document')}</li>
            <li>{t('received_email')}</li>
            <li>{t('entry_in_a_table')}</li>
            <li>{t('status_change')}</li>
          </ul>
          <p><strong>FacturaGPT</strong> {t('will_automatically_detect_available_variables_based_on_origin')}</p>
        </li>

        <li>
          <strong>{t('set_conditions_and_define_actions')}</strong>
          <p>{t('filter_when_the_workflow_should_be_triggered')}</p>
          <p>{t('examples')}:</p>
          <ul>
            <li>{t('amount_greater_than_1000_eur')}</li>
            <li>{t('document_type_equals_contract')}</li>
            <li>{t('status_equals_pending')}</li>
          </ul>
          <p>{t('you_can_configure_manually_or_using_conversational_assistant')}</p>
        </li>

        <li>
          <div className={styles.countClass}>
            <strong>{t('test_and_activate_workflow')}</strong>
            <ol>
              <li>{t('test_validate_workflow_behavior_with_real_or_simulated_data')}</li>
              <li>
                {t('save_workflow_when_ready_save_configuration_and_link_to_agent_if_desired')}
                {t('learn_how_at')}:
                <a href="#">{t('help_center_agents_add_capabilities_to_agent')}</a>
              </li>
              <li>
                {t('activate_and_publish_workflow_internal_or_shared')}
                {t('more_information_at')}:
                <a href="#">{t('help_center_community_publish_workflow')}</a>
              </li>
            </ol>
          </div>
        </li>
      </ol>
    </div>
  </div>
  <div id="CreateFirstDocument"> 
      <div className={styles.subtitle}>{t('CreateFirstDocument')}</div>
      <div className={styles.SteepCategory}>
        <p>{t('facturagpt_allows_you_to_create_two_types_of_documents')}</p>

        <ul>
          <li>
            <strong>{t('ai_generated_smart_documents')}</strong> {t('free_format_documents_like_pdf')}
          </li>
          <li>
            <strong>{t('structured_billable_documents')}</strong> {t('such_as_invoices_quotes_delivery_notes')}
          </li>
        </ul>

        <h3>{t('option_1_create_documents_with_ai_and_simple_editor')}</h3>

        <ol className={styles.olstyle}>
          <li>
            <strong>{t('open_chat_and_describe_what_you_need')}</strong>
            <p>{t('ai_will_generate_content_directly_in_visual_editor_you_can_edit')}</p>
          </li>
        </ol>

        <h3>{t('option_2_create_billable_documents')}</h3>

        <ol className={styles.olstyle}>
          <li>
            <strong>{t('click_new_document_billable_document')}</strong>
            <p>
              {t('you_can_also_start_from_chat_with_instruction_like')}:
              “{t('generate_invoice_350_eur_to_customerx_web_design')}”
            </p>
          </li>

          <li>
            <strong>{t('choose_document_type_to_create')}</strong>
            <ul>
              <li>{t('sales_invoice')}</li>
              <li>{t('sales_ticket')}</li>
              <li>{t('corrective_invoice')}</li>
              <li>{t('proforma_invoice')}</li>
              <li>{t('quote')}</li>
              <li>{t('purchase_order')}</li>
              <li>{t('sales_order')}</li>
              <li>{t('delivery_note')}</li>
              <li>{t('custom_category')}</li>
            </ul>
          </li>

          <li>
            <strong>{t('fill_in_mandatory_fields')}</strong>
            {t('you_can_fill_manually_or_let_ai_assist_you')}:
            <ul>
              <li>{t('customer_or_supplier')}</li>
              <li>{t('items_product_service_lines')}</li>
              <li>{t('taxes_dates_payment_terms_etc')}</li>
            </ul>
          </li>

          <li>
            <strong>{t('add_asset_lines_tags_variables_conditions_if_applicable')}</strong>
            <ul>
              <li>{t('linked_assets')}</li>
              <li>{t('custom_tags_and_variables')}</li>
              <li>{t('conditions_or_rules_retention_discounts_due_dates')}</li>
            </ul>
          </li>

          <li>
            <strong>{t('save_share_or_approve_document')}</strong>
          </li>
        </ol>

        <p>{t('you_can_send_by_email_share_via_link_or_integrate_into_automated_workflow')}</p>
        <br />

        <div className={styles.card}>
          <GreenExclamationIcon />
          <div className={styles.cardContent}>
            <p>
              {t('learn_how_to_automate_receiving_and_processing_documents_at')}:
              <a href="#">{t('help_center_workflows')}</a>
            </p>
          </div>
        </div>
      </div>
  </div>
  
  <div id="useCasesBusiness">
      <div className={styles.subtitle}>{t('useCases')}</div>
      <div className={styles.SteepCategory}>
        <h3>{t('freelancers_and_sole_proprietors_1_5_users')}</h3>
        <p>{t('start_with_essentials_issue_invoices_save_time')}</p>
        <ul>
          <li>{t('use_case_create_invoices_quotes_tickets_from_templates_or_ai')}</li>
          <li>{t('you_unlock_up_to_600_pages_year_basic_automation_5_workflows_file_upload_from_mobile_folder_organization')}</li>
          <li>{t('scale_when_manual_classification_is_overwhelming_more_than_50_docs_month_need_ai_customer_responses')}</li>
        </ul>

        <h3>{t('smes_and_professional_teams_5_20_users')}</h3>
        <p>{t('operations_grow_facturagpt_becomes_your_copilot')}</p>
        <ul>
          <li>{t('use_case_centralize_billing_delivery_notes_payments_documents_shared_environment_clear_rules_role_permissions_event_notifications')}</li>
          <li>{t('you_unlock_over_6000_pages_year_20_50_simultaneous_automations_120_dynamic_tables_advanced_filters_chained_workflows')}</li>
          <li>{t('scale_when_you_need_agents_to_classify_emails_extract_contract_data_trigger_alerts_based_on_conditions')}</li>
        </ul>

        <h3>{t('corporations_and_large_businesses_25_users')}</h3>
        <p>{t('your_structure_is_complex_so_should_your_workflows')}</p>
        <ul>
          <li>{t('use_case_custom_integrations_with_erps_project_based_billing_cross_validation_of_expenses_control_by_business_unit')}</li>
          <li>{t('you_unlock_up_to_12000_pages_year_or_more_unlimited_storage_nested_condition_workflows_country_based_document_management_department_cost_center_metrics')}</li>
          <li>{t('scale_when_you_need_full_traceability_staggered_approval_area_specific_ai_live_metrics_without_human_intervention')}</li>
        </ul>

        <h3>{t('partners_accounting_and_consulting_firms')}</h3>
        <p>{t('you_use_facturagpt_not_just_for_yourself_but_to_automate_for_your_clients')}</p>
        <ul>
          <li>{t('use_case_manage_billing_documentation_for_multiple_clients_with_adapted_workflows_without_duplicating_work')}</li>
          <li>{t('you_unlock_unlimited_workspaces_embedded_crm_official_training_volume_commissions_white_label_replicable_templates')}</li>
          <li>{t('scale_when_you_want_to_offer_automation_as_a_service_include_specialized_agent_support_integrate_facturagpt_into_your_accounting_processes')}</li>
        </ul>

        <h3>{t('what_all_plans_include')}</h3>
        <p>{t('document_generation_and_processing')}</p>
        <ul>
          <li>{t('customizable_tables_and_autonomous_multiagent_systems_with_generative_ai')}</li>
          <li>{t('community_access')}</li>
          <li>{t('integrations_with_gmail_drive_erps_and_more')}</li>
          <li>{t('dashboard_and_traceability')}</li>
          <li>{t('role_based_security_and_data_encryption')}</li>
          <li>{t('access_to_continuous_updates_and_improvements')}</li>
        </ul>
      </div>
  </div>
  <div id="GlosarioBasic">
      <div className={styles.subtitle}>{t('GlosarioBasic')}</div>
      <div className={styles.SteepCategory}>
        <ul>
          <li>
            <strong>{t('workspace')}</strong>
            <p>{t('shared_workspace_to_manage_documents_teams_tables_automations')}</p>
          </li>

          <li>
            <strong>{t('role')}</strong>
            <p>{t('access_level_within_workspace_owner_admin_editor_collaborator')}</p>
          </li>

          <li>
            <strong>{t('tables')}</strong>
            <p>{t('structured_database_format_information_manage_contacts_assets_documents')}</p>
          </li>

          <li>
            <strong>{t('workflow')}</strong>
            <p>{t('automated_action_flow_triggered_by_conditions_saves_time_on_repetitive_tasks')}</p>
          </li>

          <li>
            <strong>{t('token')}</strong>
            <p>{t('connection_key_linking_account_to_ai_model_gpt_claude_gemini_required_for_agents')}</p>
          </li>

          <li>
            <strong>{t('agent')}</strong>
            <p>{t('intelligent_system_designed_to_interact_reason_and_act_autonomously_or_assisted')}</p>
            <p>{t('can_answer_chat_classify_data_generate_documents_execute_complex_tasks')}</p>
            <p>{t('integrates_multiagent_capabilities_with_advanced_coordination_for_real_time_optimization')}</p>
          </li>

          <li>
            <strong>{t('variables')}</strong>
            <p>{t('custom_data_fields_within_a_table_each_entry_built_from_variables')}</p>
            <p>{t('you_can_create_new_variables_based_on_your_needs')}</p>
          </li>

          <li>
            <strong>{t('status')}</strong>
            <p>{t('represents_lifecycle_stage_of_document_or_task_pending_paid_rejected_due')}</p>
            <p>{t('you_can_use_statuses_to_filter_approve_or_trigger_automations')}</p>
          </li>
        </ul>
      </div>
  </div>
  <div id="shortcuts">
    <div className={styles.subtitle}>
       <h3>{t("shortcuts")}</h3>
    </div>
    <div className={styles.shortcutsContainer}>
      {shortcuts.map((item, index) => (
        <div key={index} className={styles.shortcutsCard}>
          <div className={styles.shortcuts}>
            {item.hasIcon && <ShortCutIcon />}
            {item.keys.map((k, i) => (
              <React.Fragment key={i}>
                {renderKey(k)}
                {i < item.keys.length - 1 && ' + '}
              </React.Fragment>
            ))}
          </div>
          <p className={styles.action}>{item.action}</p>
        </div>
      ))}
    </div>
  </div>
  <div id="nowwhat">
      <div className={styles.subtitle}>
        {t('nowwhat')}
      </div>
      <div className={styles.SteepCategory}>
        <p>
          &rarr; {t('next_step_configure_account_manage_workspace')}{' '}
          <a href="#">{t('yourAccount')}</a>.
        </p>
        <p>
          &rarr; {t('ready_to_get_started_explore_how_to_create_and_automate')}{' '}
          <a href="#">{t('workflows')}</a> {t('and')}{' '}
          <a href="#agentes-chats">{t('agents_chats')}</a>.
        </p>
        <p>
          &rarr; {t('prefer_to_learn_by_watching')}{' '}
          <a href="#">{t('visit_our_library_of_short_videos')}</a>.
        </p>
      </div>
  </div>
</div>
      
  );
};

export default YourAccount;
